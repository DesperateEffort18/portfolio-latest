import 'dotenv/config';
import { Pinecone } from '@pinecone-database/pinecone';
import { embedText, EMBEDDING_DIMENSIONS, PINECONE_NAMESPACE } from './gemini.js';
import { portfolioData } from './portfolio-data.js';

// Initialize clients
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const indexName = process.env.PINECONE_INDEX_NAME || 'portfolio-rag';
const index = pinecone.index(indexName).namespace(PINECONE_NAMESPACE);

function splitText(text, maxLength = 500) {
	if (!text) return [];
	if (text.length <= maxLength) return [text.trim()];

	const chunks = [];
	const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(p => p.length > 0);

	for (const paragraph of paragraphs) {
		if (paragraph.length <= maxLength) {
			chunks.push(paragraph);
		} else {
			const sentences = paragraph.match(/[^.!?]+[.!?]*|/g) || [];
			let currentChunk = '';
			for (const sentence of sentences) {
				if ((currentChunk + ' ' + sentence).length > maxLength && currentChunk) {
					chunks.push(currentChunk.trim());
					currentChunk = sentence;
				} else {
					currentChunk += ' ' + sentence;
				}
			}
			if (currentChunk) chunks.push(currentChunk.trim());
		}
	}
	return chunks.filter(c => c.length > 0);
}

async function main() {
	console.log('Starting the indexing process with robust chunking...');
	const chunks = [];

	// 'About' section
	splitText(portfolioData.about).forEach(paragraph => {
		chunks.push({
			text: `About Aditya Rakshit: ${paragraph}`,
			source: 'About Me'
		});
	});

	// 'Education' section
	(portfolioData.education || []).forEach(edu => {
		chunks.push({
			text: `Aditya's education includes a ${edu.degree} from ${edu.school}, with details: ${edu.details}.`,
			source: 'Education'
		});
	});

	// 'Experience' section
	(portfolioData.experience || []).forEach(exp => {
		const description = `Aditya Rakshit's work experience includes the role of ${exp.role} at ${exp.company} (${exp.period}). Key responsibilities and achievements include: ${exp.desc.join(' ')}`;
		splitText(description).forEach(chunk => {
			chunks.push({
				text: chunk,
				source: `Experience: ${exp.role} at ${exp.company} (${exp.period})`
			});
		});
	});

	// 'Projects' section
	console.log(`Processing ${(portfolioData.projects || []).length} projects...`);
	(portfolioData.projects || []).forEach(proj => {
		console.log(`Processing project: ${proj.name}`);
		const cleanDescription = proj.desc.map(d => d.replace(/<[^>]*>/g, '')).join(' ');
		const text = `Aditya Rakshit's project "${proj.name}" (${proj.date}), built using ${proj.tech}, is described as follows: ${cleanDescription}`;
		const projectChunks = splitText(text);
		console.log(`   -> Generated ${projectChunks.length} chunks for ${proj.name}`);
		projectChunks.forEach(chunk => {
			chunks.push({
				text: chunk,
				source: `Project: ${proj.name} (${proj.date})`
			});
		});
	});

	// 'Leadership' section
	(portfolioData.leadership || []).forEach(lead => {
		const points = lead.points.join(' ');
		const text = `Aditya Rakshit's leadership experience includes the role of ${lead.role} at ${lead.org} (${lead.period}). Key accomplishments include: ${points}`;
		splitText(text).forEach(chunk => {
			chunks.push({
				text: chunk,
				source: `Leadership: ${lead.role}`
			});
		});
	});

	// 'Certifications' section
	(portfolioData.certifications || []).forEach(cert => {
		chunks.push({
			text: `Aditya holds the certification: "${cert.name}" from ${cert.issuer}.`,
			source: 'Certifications'
		});
	});

	// 'Talks' section
	(portfolioData.talks || []).forEach(talk => {
		chunks.push({
			text: `Aditya gave a talk titled "${talk.title}" at ${talk.venue}.`,
			source: 'Talks & Lectures'
		});
	});

	// 'Skills' section
	for (const category in (portfolioData.skills || {})) {
		const text = `In the category "${category}", Aditya has the following skills: ${portfolioData.skills[category].join(', ')}.`;
		chunks.push({ text: text, source: 'Skills' });
	}

	// 'Languages' section
	const languageString = (portfolioData.languages || []).map(l => `${l.lang} (${l.proficiency})`).join(', ');
	chunks.push({
		text: `Aditya speaks the following languages: ${languageString}.`,
		source: 'Languages'
	});

	// 'Contact' section
	const contactInfo = portfolioData.contact;
	chunks.push({
		text: `Contact information for Aditya Rakshit: Email is ${contactInfo.email}, LinkedIn profile is at ${contactInfo.linkedin}, and GitHub is ${contactInfo.github}.`,
		source: 'Contact Information'
	});

	const validChunks = chunks.filter(chunk => chunk.text && chunk.text.trim() !== '');
	console.log(`Successfully created ${validChunks.length} valid data chunks.`);

	if (validChunks.length === 0) {
		console.log("No data to index. Exiting.");
		return;
	}

	console.log('\n--- Generating Embeddings One by One ---');
	const allVectors = [];
	for (let i = 0; i < validChunks.length; i++) {
		const chunk = validChunks[i];
		try {
			console.log(`Embedding chunk ${i + 1}/${validChunks.length}: "${chunk.text.substring(0, 70)}..."`);
			const values = await embedText(chunk.text);

			allVectors.push({
				id: `portfolio-v2-doc-${i}`,
				values,
				metadata: { text: chunk.text, source: chunk.source },
			});

		} catch (err) {
			console.error(`\n❌❌❌ FATAL ERROR on Chunk #${i} ❌❌❌`);
			console.error(`🅢 Source: ${chunk.source}\n`);
			console.error(`🅟 Problematic Text, Len: ${chunk.text.length} Text: ${chunk.text}\n`);
			console.error("🅞 Original Error:", err);
			throw new Error("Indexing failed on the chunk logged above.");
		}
	}

	console.log('\nAll embeddings generated successfully. Storing vectors in Pinecone...');

	// Create the index if it doesn't exist (unused free-plan indexes can be removed)
	await pinecone.createIndex({
		name: indexName,
		dimension: EMBEDDING_DIMENSIONS,
		metric: 'cosine',
		spec: { serverless: { cloud: 'aws', region: 'us-east-1' } },
		suppressConflicts: true,
		waitUntilReady: true
	});

	// Upsert vectors to Pinecone in batches
	for (let i = 0; i < allVectors.length; i += 100) {
		const batch = allVectors.slice(i, i + 100);
		await index.upsert(batch);
		console.log(`Upserted batch ${Math.floor(i / 100) + 1} to Pinecone.`);
	}

	// Remove leftovers from a previous, longer version of the portfolio
	const leftoverIds = Array.from({ length: 100 }, (_, i) => `portfolio-v2-doc-${allVectors.length + i}`);
	await index.deleteMany(leftoverIds);

	console.log('✅ Successfully indexed all portfolio data!');
}

main().catch(err => {
	console.error("\nAn error occurred during the indexing process:", err.message);
});