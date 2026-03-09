import re
import spacy
from collections import Counter

nlp = spacy.load("en_core_web_sm")

INDUSTRY_KEYWORDS = {
    "Agriculture & Farming": [
        "farmer", "farming", "agriculture", "crop", "vegetable", "fruit",
        "livestock", "harvest", "soil", "irrigation", "agri"
    ],
    "Technology & Software": [
        "software", "app", "mobile", "platform", "system", "saas",
        "artificial intelligence", "ai", "web", "cloud", "data", "tech"
    ],
    "Food & Beverage": [
        "restaurant", "food", "beverage", "delivery", "kitchen", "meal",
        "drink", "snack", "catering"
    ],
    "Education & Training": [
        "education", "training", "learning", "student", "teacher",
        "course", "academy", "tutor", "school"
    ],
    "Healthcare & Wellness": [
        "health", "medical", "doctor", "patient", "hospital",
        "wellness", "fitness", "clinic", "therapy"
    ],
    "Tourism & Hospitality": [
        "travel", "tourism", "hotel", "guest", "booking", "tour",
        "hospitality", "vacation"
    ],
    "E-commerce & Retail": [
        "ecommerce", "retail", "shop", "store", "online shopping",
        "customer", "marketplace", "product"
    ],
    "Manufacturing": [
        "manufacturing", "factory", "production", "machine",
        "industrial", "assembly", "material"
    ],
    "Professional Services": [
        "consulting", "service", "legal", "accounting", "agency",
        "advisory", "professional"
    ],
}

def clean_text(text: str) -> str:
    if not text:
        return ""
    return re.sub(r"\s+", " ", text).strip()

def extract_keywords(text: str, top_n: int = 8):
    doc = nlp(text)

    keywords = []

    # 1. noun chunks
    for chunk in doc.noun_chunks:
        phrase = chunk.text.lower().strip()
        if len(phrase) > 2 and phrase not in keywords:
            keywords.append(phrase)

    # 2. important lemmas
    lemmas = []
    for token in doc:
        if (
            not token.is_stop
            and not token.is_punct
            and not token.like_num
            and token.pos_ in {"NOUN", "PROPN", "ADJ"}
        ):
            lemma = token.lemma_.lower().strip()
            if len(lemma) > 2:
                lemmas.append(lemma)

    lemma_counts = Counter(lemmas)
    for word, _ in lemma_counts.most_common(top_n * 2):
        if word not in keywords:
            keywords.append(word)

    return keywords[:top_n]

def suggest_industry(text: str):
    text_lower = text.lower()
    scores = {}

    for industry, words in INDUSTRY_KEYWORDS.items():
        score = 0
        for w in words:
            if w in text_lower:
                score += 1
        scores[industry] = score

    best_industry = max(scores, key=scores.get)
    if scores[best_industry] == 0:
        return "Other", scores

    return best_industry, scores

def analyse_idea_text(data: dict):
    combined_text = " ".join([
        clean_text(data.get("problem", "")),
        clean_text(data.get("solution", "")),
        clean_text(data.get("uvp", "")),
        clean_text(data.get("primary_market", "")),
    ]).strip()

    if not combined_text:
        return {
            "industry_nlp_suggested": None,
            "keywords_extracted": [],
            "industry_scores": {},
            "nlp_note": "No meaningful text provided."
        }

    keywords = extract_keywords(combined_text)
    industry, scores = suggest_industry(combined_text)

    return {
        "industry_nlp_suggested": industry,
        "keywords_extracted": keywords,
        "industry_scores": scores,
        "nlp_note": "Assistive NLP only. Final selection remains with the user."
    }