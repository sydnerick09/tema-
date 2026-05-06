import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const taskData = [
  { category: 'NLP', title: 'Sentiment Labeling', description: 'Label the sentiment of customer reviews as positive, negative, or neutral.', reward: 12, isFree: true, order: 1 },
  { category: 'Classification', title: 'News Category Tagging', description: 'Classify news headlines into the correct topic category.', reward: 15, order: 2 },
  { category: 'Annotation', title: 'Named Entity Recognition', description: 'Identify and label people, places, and organizations in text.', reward: 18, order: 3 },
  { category: 'NLP', title: 'Paraphrase Detection', description: 'Determine if two sentences convey the same meaning.', reward: 14, order: 4 },
  { category: 'Data Cleaning', title: 'Duplicate Record Detection', description: 'Find and flag duplicate entries in a dataset.', reward: 20, order: 5 },
  { category: 'Translation', title: 'Language Identification', description: 'Identify the language of given text samples.', reward: 10, order: 6 },
  { category: 'Classification', title: 'Topic Modeling', description: 'Assign topics to paragraphs from a collection of documents.', reward: 16, order: 7 },
  { category: 'Annotation', title: 'Image Caption Evaluation', description: 'Rate the quality of AI-generated image captions.', reward: 22, order: 8 },
  { category: 'NLP', title: 'Toxicity Detection', description: 'Identify toxic or harmful content in social media posts.', reward: 19, order: 9 },
  { category: 'Data Cleaning', title: 'Spelling Correction', description: 'Correct spelling errors in a set of text samples.', reward: 13, order: 10 },
  { category: 'Classification', title: 'Intent Recognition', description: 'Classify user queries by their intended action or goal.', reward: 17, order: 11 },
  { category: 'Annotation', title: 'Bounding Box Validation', description: 'Verify that bounding boxes correctly surround objects in images.', reward: 25, order: 12 },
  { category: 'NLP', title: 'Coreference Resolution', description: 'Link pronouns to their corresponding noun phrases in text.', reward: 21, order: 13 },
  { category: 'Translation', title: 'Swahili Text Validation', description: 'Validate English-to-Swahili translations for accuracy.', reward: 23, order: 14 },
  { category: 'Data Cleaning', title: 'Date Format Normalization', description: 'Standardize date formats across a dataset.', reward: 11, order: 15 },
  { category: 'NLP', title: 'Emotion Classification', description: 'Identify the primary emotion expressed in short text snippets.', reward: 16, order: 16 },
  { category: 'Classification', title: 'Product Review Rating', description: 'Assign a star rating to product reviews based on content.', reward: 14, order: 17 },
  { category: 'Annotation', title: 'Audio Transcript Correction', description: 'Fix errors in AI-generated audio transcripts.', reward: 28, order: 18 },
  { category: 'NLP', title: 'Question Answering Evaluation', description: 'Rate the accuracy of AI answers to factual questions.', reward: 24, order: 19 },
  { category: 'Data Cleaning', title: 'Missing Value Imputation', description: 'Fill in missing values in structured data tables using context.', reward: 18, order: 20 },
  { category: 'Classification', title: 'Spam Detection', description: 'Mark messages as spam or legitimate based on content.', reward: 12, order: 21 },
  { category: 'Annotation', title: 'Facial Expression Labeling', description: 'Label emotions shown in facial expression images.', reward: 20, order: 22 },
  { category: 'NLP', title: 'Summarization Quality Check', description: 'Evaluate AI-generated summaries for coherence and completeness.', reward: 26, order: 23 },
  { category: 'Translation', title: 'French Phrase Evaluation', description: 'Rate the fluency and accuracy of French translations.', reward: 22, order: 24 },
  { category: 'Data Cleaning', title: 'Address Standardization', description: 'Format addresses into a consistent, standardized structure.', reward: 15, order: 25 },
  { category: 'NLP', title: 'Keyword Extraction', description: 'Extract the top 5 keywords from each given document.', reward: 13, order: 26 },
  { category: 'Classification', title: 'Medical Symptom Tagging', description: 'Tag medical notes with relevant symptom categories.', reward: 30, order: 27 },
  { category: 'Annotation', title: 'Pose Estimation Review', description: 'Verify human pose estimation keypoints on images.', reward: 27, order: 28 },
  { category: 'NLP', title: 'Dialogue Act Classification', description: 'Classify each utterance in a conversation by its communicative function.', reward: 19, order: 29 },
  { category: 'Data Cleaning', title: 'Phone Number Validation', description: 'Validate and format phone numbers to E.164 standard.', reward: 10, order: 30 },
  { category: 'Classification', title: 'Legal Document Tagging', description: 'Tag legal clauses with appropriate category labels.', reward: 35, order: 31 },
  { category: 'Translation', title: 'Arabic Text Evaluation', description: 'Check Arabic translations for cultural appropriateness.', reward: 25, order: 32 },
  { category: 'Annotation', title: 'Video Scene Segmentation', description: 'Mark the start and end of scene transitions in video clips.', reward: 32, order: 33 },
  { category: 'NLP', title: 'Argument Mining', description: 'Identify claims and evidence in argumentative texts.', reward: 28, order: 34 },
  { category: 'Data Cleaning', title: 'Currency Normalization', description: 'Convert all monetary values to a base currency with context.', reward: 14, order: 35 },
  { category: 'Classification', title: 'Financial News Sentiment', description: 'Rate the market sentiment of financial news articles.', reward: 22, order: 36 },
  { category: 'Annotation', title: 'Road Sign Recognition', description: 'Label and validate road sign detections in driving images.', reward: 24, order: 37 },
  { category: 'NLP', title: 'Discourse Analysis', description: 'Identify rhetorical relations between text segments.', reward: 29, order: 38 },
  { category: 'Translation', title: 'Hausa Dialect Validation', description: 'Verify Hausa language translations from English text.', reward: 26, order: 39 },
  { category: 'Data Cleaning', title: 'Geolocation Tagging', description: 'Attach correct location tags to place-name mentions in text.', reward: 17, order: 40 },
  { category: 'NLP', title: 'Textual Entailment', description: 'Determine if a hypothesis is entailed by a given premise.', reward: 20, order: 41 },
  { category: 'Classification', title: 'E-commerce Product Tagging', description: 'Assign category tags to online store product listings.', reward: 16, order: 42 },
  { category: 'Annotation', title: 'Handwriting Recognition QA', description: 'Check AI-recognized handwritten text for accuracy.', reward: 23, order: 43 },
  { category: 'NLP', title: 'Style Transfer Evaluation', description: 'Rate how well rewritten text matches a given writing style.', reward: 21, order: 44 },
  { category: 'Data Cleaning', title: 'Email Cleaning', description: 'Remove irrelevant content and boilerplate from email datasets.', reward: 13, order: 45 },
  { category: 'Classification', title: 'Cybersecurity Threat Labeling', description: 'Classify security incident reports by threat type.', reward: 38, order: 46 },
  { category: 'Translation', title: 'Yoruba Phrase Check', description: 'Validate English-to-Yoruba phrase translations.', reward: 24, order: 47 },
  { category: 'Annotation', title: 'Depth Map Annotation', description: 'Label near, mid, and far regions in depth estimation maps.', reward: 30, order: 48 },
  { category: 'NLP', title: 'Reading Comprehension QA', description: 'Answer questions based on provided reading passages.', reward: 18, order: 49 },
  { category: 'Data Cleaning', title: 'Demographic Data Validation', description: 'Validate age, gender, and location fields in survey data.', reward: 15, order: 50 },
]

async function main() {
  console.log('Seeding tasks...')
  for (const task of taskData) {
    await prisma.task.upsert({
      where: { id: task.order.toString().padStart(4, '0') },
      update: {},
      create: {
        id: task.order.toString().padStart(4, '0'),
        ...task,
        difficulty: task.order <= 10 ? 'easy' : task.order <= 30 ? 'medium' : 'hard',
      },
    })
  }
  console.log('Seeding complete.')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
