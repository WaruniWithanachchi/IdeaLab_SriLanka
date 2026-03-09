"""
IdeaLab Sri Lanka — Rule-Based Feasibility Evaluation Engine
============================================================
FR3: Feasibility Evaluation & Analysis

Design principles:
  * Fully explainable — every score traces to an explicit IF–THEN rule
  * No black-box ML — scoring matrices and threshold logic only
  * Pandas/NumPy for aggregation and comparison
  * Academic justification: "A rule-based evaluation engine ensures
    interpretability, transparency, and trust in early-stage decision-making."

Dimensions evaluated:
  1. Market Feasibility       (weight: 0.30)
  2. Financial Feasibility    (weight: 0.30)
  3. Technical Feasibility    (weight: 0.20)
  4. Operational Feasibility  (weight: 0.20)
"""


"""
IdeaLab Sri Lanka — 4-Dimension Rule-Based Feasibility Evaluation Engine
========================================================================
FR3: Feasibility Evaluation & Analysis

Architecture:
    1. Input Normalization
    2. Core 4-Dimension Scoring
    3. Sri Lanka Localization Layer
    4. Cross-Dimension Consistency Checks
    5. Confidence & Missing-Data Analysis
    6. Explainability Output
    7. Persistence Helper

Dimensions:
    - Market Feasibility      (30%)
    - Financial Feasibility   (25%)
    - Technical Feasibility   (20%)
    - Operational Feasibility (25%)

Note:
    Team capability is evaluated inside Operational feasibility.
"""

from app import db
from app.models.evaluation import FeasibilityEvaluation, EvaluationDimension


DIM_WEIGHTS = {
    "market": 0.30,
    "financial": 0.25,
    "technical": 0.20,
    "operational": 0.25,
}


def _txt(value):
    return (value or "").strip()


def _num(value):
    try:
        return float(value or 0)
    except (TypeError, ValueError):
        return 0.0


def _contains_any(text, words):
    text = (text or "").lower()
    return any(word.lower() in text for word in words)


def _safe_len(text):
    return len((text or "").strip())


def infer_business_model(revenue_streams, solution_text):
    joined = " ".join(revenue_streams or []).lower()
    st = (solution_text or "").lower()

    if "commission" in joined or "marketplace" in st:
        return "marketplace"
    if "subscription" in joined:
        return "subscription"
    if "delivery" in st or "logistics" in st:
        return "logistics"
    if "service" in st:
        return "service"
    if "product" in joined or "sales" in joined:
        return "retail"
    return "general"


def normalize_idea(idea):
    normalized = {
        "business_name": _txt(idea.business_name),
        "industry": _txt(idea.industry).lower(),
        "problem": _txt(idea.problem),
        "solution": _txt(idea.solution),
        "uvp": _txt(idea.uvp),
        "primary_market": _txt(idea.primary_market),
        "secondary_market": _txt(idea.secondary_market),
        "target_market": " ".join(
            filter(None, [_txt(idea.primary_market), _txt(idea.secondary_market)])
        ).strip(),
        "market_size": _txt(idea.market_size),
        "acquisition": _txt(idea.acquisition),
        "competition": _txt(idea.competition),
        "revenue_streams": idea.revenue_streams or [],
        "pricing": _txt(idea.pricing),
        "monthly_revenue": _num(idea.monthly_revenue),
        "break_even": _txt(idea.break_even),
        "cost_structure": _txt(idea.cost_structure),
        "capital_required": _num(idea.capital_required),
        "team_requirements": _txt(idea.team_requirements),
        "technology": _txt(idea.technology),
        "partnerships": _txt(idea.partnerships),
        "location_req": _txt(idea.location_req),
    }

    normalized["business_model"] = infer_business_model(
        normalized["revenue_streams"],
        normalized["solution"]
    )

    critical_fields = {
        "primary_market": normalized["primary_market"],
        "pricing": normalized["pricing"],
        "cost_structure": normalized["cost_structure"],
        "acquisition": normalized["acquisition"],
        "technology": normalized["technology"],
        "partnerships": normalized["partnerships"],
        "location_req": normalized["location_req"],
    }

    normalized["missing_fields"] = [
        key for key, value in critical_fields.items() if not value
    ]

    return normalized


def _blank_dimension():
    return {
        "score": 0,
        "strengths": [],
        "weaknesses": [],
        "risks": [],
        "recommendations": [],
        "rule_triggers": [],
        "assumptions": [],
    }


def core_dimension_scoring(n):
    market = _blank_dimension()
    financial = _blank_dimension()
    technical = _blank_dimension()
    operational = _blank_dimension()

    # =========================================================
    # 1. MARKET FEASIBILITY
    # =========================================================
    if _safe_len(n["problem"]) >= 80:
        market["score"] += 20
        market["strengths"].append("Problem statement is clear and specific.")
        market["rule_triggers"].append("CORE_MKT_01")
    else:
        market["weaknesses"].append("Problem statement needs more specificity.")
        market["recommendations"].append("Describe the customer problem more concretely.")

    if _safe_len(n["uvp"]) >= 40:
        market["score"] += 15
        market["strengths"].append("Unique value proposition is defined.")
        market["rule_triggers"].append("CORE_MKT_02")
    else:
        market["weaknesses"].append("Unique value proposition is weak or underdefined.")
        market["recommendations"].append("Clarify why this idea is better than alternatives.")

    if n["primary_market"]:
        market["score"] += 20
        market["strengths"].append("Primary target market is identified.")
        market["rule_triggers"].append("CORE_MKT_03")
    else:
        market["weaknesses"].append("Primary target market is missing.")
        market["recommendations"].append("Define the main customer segment clearly.")

    if n["market_size"]:
        market["score"] += 15
        market["strengths"].append("A market size estimate is provided.")
        market["rule_triggers"].append("CORE_MKT_04")
        market["assumptions"].append("Provided market size estimate is realistic.")
    else:
        market["weaknesses"].append("Market size estimate is missing.")
        market["recommendations"].append("Estimate the size of the target market.")

    if n["competition"]:
        market["score"] += 15
        market["strengths"].append("Competition has been considered.")
        market["rule_triggers"].append("CORE_MKT_05")
    else:
        market["weaknesses"].append("Competition analysis is missing.")
        market["recommendations"].append("Identify direct, indirect, and substitute competitors.")

    if n["acquisition"]:
        market["score"] += 15
        market["strengths"].append("A customer acquisition path is described.")
        market["rule_triggers"].append("CORE_MKT_06")
    else:
        market["weaknesses"].append("Customer acquisition path is unclear.")
        market["recommendations"].append("Explain how the first customers will be reached.")

    # =========================================================
    # 2. FINANCIAL FEASIBILITY
    # =========================================================
    if n["revenue_streams"]:
        financial["score"] += 20
        financial["strengths"].append("Revenue streams are defined.")
        financial["rule_triggers"].append("CORE_FIN_01")
        if len(n["revenue_streams"]) >= 2:
            financial["score"] += 5
            financial["strengths"].append("Multiple revenue streams improve resilience.")
            financial["rule_triggers"].append("CORE_FIN_01B")
    else:
        financial["weaknesses"].append("Revenue streams are missing.")
        financial["recommendations"].append("Add at least one clear revenue stream.")

    if n["pricing"]:
        financial["score"] += 20
        financial["strengths"].append("Pricing strategy is stated.")
        financial["rule_triggers"].append("CORE_FIN_02")
    else:
        financial["weaknesses"].append("Pricing strategy is missing.")
        financial["recommendations"].append("Define how the business will charge customers.")

    if n["monthly_revenue"] > 0:
        financial["score"] += 15
        financial["strengths"].append("Expected monthly revenue has been estimated.")
        financial["rule_triggers"].append("CORE_FIN_03")
        financial["assumptions"].append("Revenue estimate is achievable within the proposed market.")
    else:
        financial["weaknesses"].append("Expected monthly revenue is missing.")
        financial["recommendations"].append("Estimate expected monthly revenue conservatively.")

    if n["break_even"]:
        financial["score"] += 10
        financial["strengths"].append("Break-even timeline is identified.")
        financial["rule_triggers"].append("CORE_FIN_04")
        if _contains_any(n["break_even"], ["12", "12 months", "1 year", "6 months", "3 months"]):
            financial["score"] += 5
            financial["strengths"].append("Break-even target appears reasonably ambitious.")
            financial["rule_triggers"].append("CORE_FIN_04B")
    else:
        financial["weaknesses"].append("Break-even timeline is missing.")
        financial["recommendations"].append("Estimate when the business can cover its costs.")

    if n["cost_structure"]:
        financial["score"] += 20
        financial["strengths"].append("Cost structure is described.")
        financial["rule_triggers"].append("CORE_FIN_05")
    else:
        financial["weaknesses"].append("Cost structure is missing.")
        financial["recommendations"].append("List the main operating and startup costs.")

    if n["capital_required"] > 0:
        financial["score"] += 15
        financial["strengths"].append("Capital requirement is identified.")
        financial["rule_triggers"].append("CORE_FIN_06")
        financial["assumptions"].append("Initial capital estimate is sufficient for launch.")
    else:
        financial["weaknesses"].append("Capital requirement is missing.")
        financial["recommendations"].append("Estimate the capital needed to launch.")

    # =========================================================
    # 3. TECHNICAL FEASIBILITY
    # =========================================================
    if _safe_len(n["solution"]) >= 60:
        technical["score"] += 20
        technical["strengths"].append("Solution concept is described with enough detail.")
        technical["rule_triggers"].append("CORE_TEC_01")
    else:
        technical["weaknesses"].append("Solution overview is too brief.")
        technical["recommendations"].append("Explain how the solution works in practice.")

    if n["technology"]:
        technical["score"] += 30
        technical["strengths"].append("Technology requirements are identified.")
        technical["rule_triggers"].append("CORE_TEC_02")
    else:
        technical["weaknesses"].append("Technology requirements are missing.")
        technical["recommendations"].append("List the technology, software, or equipment needed.")

    if _contains_any(n["technology"], ["mobile", "app", "cloud", "platform", "software", "dashboard", "api"]):
        technical["score"] += 20
        technical["strengths"].append("Technical approach appears feasible with common tools.")
        technical["rule_triggers"].append("CORE_TEC_03")
    else:
        technical["risks"].append("Technical implementation path needs more clarity.")
        technical["recommendations"].append("Specify the implementation stack or technical setup.")

    if n["team_requirements"]:
        technical["score"] += 15
        technical["strengths"].append("Some implementation ownership is indicated.")
        technical["rule_triggers"].append("CORE_TEC_04")
    else:
        technical["weaknesses"].append("Implementation ownership is unclear.")
        technical["recommendations"].append("Clarify who will build or maintain the solution.")

    if _contains_any(n["technology"], ["ai", "machine learning", "nlp"]):
        technical["risks"].append("Advanced technical claims may increase implementation complexity.")
        technical["rule_triggers"].append("CORE_TEC_05")

    technical["assumptions"].append("Required technology can be implemented within the available budget.")

    # =========================================================
    # 4. OPERATIONAL FEASIBILITY
    # =========================================================
    if n["partnerships"]:
        operational["score"] += 20
        operational["strengths"].append("Partnerships or supplier relationships are identified.")
        operational["rule_triggers"].append("CORE_OPS_01")
    else:
        operational["weaknesses"].append("Partnership or supplier path is unclear.")
        operational["recommendations"].append("Identify the first partners or suppliers.")

    if n["location_req"]:
        operational["score"] += 15
        operational["strengths"].append("Location requirements are identified.")
        operational["rule_triggers"].append("CORE_OPS_02")
    else:
        operational["weaknesses"].append("Location requirements are missing.")
        operational["recommendations"].append("Clarify office, storage, field, or service area needs.")

    if n["acquisition"]:
        operational["score"] += 10
        operational["strengths"].append("Go-to-market operations are partly defined.")
        operational["rule_triggers"].append("CORE_OPS_03")

    if n["cost_structure"]:
        operational["score"] += 10
        operational["strengths"].append("Operating costs are partly understood.")
        operational["rule_triggers"].append("CORE_OPS_04")

    # Team capability is part of operational
    if n["team_requirements"]:
        operational["score"] += 25
        operational["strengths"].append("Execution team requirements are described.")
        operational["rule_triggers"].append("CORE_OPS_05")
    else:
        operational["weaknesses"].append("Execution team capacity is unclear.")
        operational["recommendations"].append("Define the core roles required to operate the business.")

    if _contains_any(n["team_requirements"], ["developer", "marketing", "operations", "manager", "logistics", "sales"]):
        operational["score"] += 10
        operational["strengths"].append("Some functional roles are represented in the proposed team.")
        operational["rule_triggers"].append("CORE_OPS_06")

    if _contains_any(n["solution"], ["delivery", "logistics", "pickup", "warehouse", "supply"]):
        operational["risks"].append("Logistics execution may increase day-to-day complexity.")
        operational["recommendations"].append("Pilot operations in one small area before scaling.")
        operational["rule_triggers"].append("CORE_OPS_07")

    operational["assumptions"].append("Suppliers, workflows, and operational partners can be coordinated.")

    for dim in [market, financial, technical, operational]:
        dim["score"] = max(0, min(dim["score"], 100))

    return {
        "market": market,
        "financial": financial,
        "technical": technical,
        "operational": operational,
    }


def apply_sri_lanka_localization(n, core):
    """
    Sri Lanka-specific rule layer:
        - affordability
        - informal competition
        - trust mechanisms
        - manageable launch geography
        - logistics realism
        - import / FX sensitivity
        - agriculture / tourism context
    """
    loc = {
        "market_notes": [],
        "financial_constraints": [],
        "operational_risks": [],
        "consumer_behavior_flags": [],
        "industry_constraints": [],
        "recommendations": [],
        "contradictions": [],
    }

    target = n["target_market"].lower()
    pricing = n["pricing"].lower()
    competition = n["competition"].lower()
    acquisition = n["acquisition"].lower()
    location = n["location_req"].lower()
    partners = n["partnerships"].lower()
    industry = n["industry"]
    solution = n["solution"].lower()
    technology = n["technology"].lower()
    team = n["team_requirements"].lower()

    # SLMKT_02 — locally specific target
    if any(k in target for k in [
        "colombo", "kandy", "galle", "district", "province", "restaurants",
        "households", "sme", "farmers", "students", "retailers", "hotels"
    ]):
        core["market"]["score"] += 10
        core["market"]["strengths"].append("Target market is locally specific.")
        core["market"]["rule_triggers"].append("SLMKT_02")
        loc["market_notes"].append("Target segment is actionable in the Sri Lankan context.")
    else:
        core["market"]["score"] -= 8
        core["market"]["weaknesses"].append("Target market is too broad for local validation.")
        loc["recommendations"].append("Narrow the target to a city, district, or defined segment.")

    # SLMKT_03 / SLFIN_02 — affordability awareness
    if any(k in pricing for k in ["affordable", "commission", "%", "subscription", "entry", "low"]):
        core["financial"]["score"] += 9
        core["financial"]["rule_triggers"].append("SLFIN_02")
        loc["financial_constraints"].append("Pricing shows some awareness of local affordability.")
    else:
        loc["financial_constraints"].append("Affordability fit is unclear.")

    # SLMKT_04 — informal competition awareness
    if any(k in competition for k in ["whatsapp", "facebook", "instagram", "middlemen", "manual", "local market", "informal"]):
        core["market"]["score"] += 8
        core["market"]["strengths"].append("Informal alternatives are recognized.")
        core["market"]["rule_triggers"].append("SLMKT_04")
        loc["consumer_behavior_flags"].append("Informal alternatives are recognized.")
    else:
        loc["recommendations"].append("Include informal alternatives and substitute competitors.")

    # SLMKT_05 — trust path
    if any(k in acquisition + " " + partners for k in [
        "partnership", "cooperative", "referral", "testimonial",
        "restaurant", "institution", "school", "association"
    ]):
        core["market"]["score"] += 9
        core["market"]["strengths"].append("Trust-building path exists.")
        core["market"]["rule_triggers"].append("SLMKT_05")
        loc["consumer_behavior_flags"].append("Trust-building path exists.")
    else:
        core["market"]["score"] -= 6
        loc["recommendations"].append("Add trust-building channels such as partnerships, referrals, or pilot proof.")

    # SLOPS_02 — manageable launch area
    if any(k in target + " " + location + " " + solution for k in ["colombo", "district", "pilot", "city", "zone", "colombo area"]):
        core["operational"]["score"] += 9
        core["operational"]["rule_triggers"].append("SLOPS_02")
        loc["operational_risks"].append("Launch scope appears manageable.")
    else:
        core["operational"]["score"] -= 6
        loc["recommendations"].append("Start with one pilot district, city, or service zone.")

    # SLOPS_05 — logistics recognition
    if any(k in solution + " " + location + " " + partners for k in [
        "delivery", "warehouse", "packing", "logistics", "courier", "collection", "storage"
    ]):
        core["operational"]["score"] += 9
        core["operational"]["rule_triggers"].append("SLOPS_05")
        loc["operational_risks"].append("Logistics requirements are recognized, but execution complexity remains.")

    # SLFIN_06 — import / FX risk
    if any(k in technology + " " + n["cost_structure"].lower() for k in [
        "import", "subscription", "cloud", "foreign", "usd", "hosting"
    ]):
        loc["financial_constraints"].append("Imported or FX-sensitive costs may affect sustainability.")

    # SLTEAM_02 / SLTEAM_03 inside operational
    if _contains_any(team, ["developer", "marketing", "operations", "manager", "sales"]):
        core["operational"]["score"] += 5
        core["operational"]["rule_triggers"].append("SLTEAM_02")
    else:
        loc["recommendations"].append("Address missing technical, business, or operational roles.")

    if _contains_any(partners, ["cooperative", "association", "supplier", "delivery", "restaurant"]):
        core["operational"]["score"] += 5
        core["operational"]["rule_triggers"].append("SLTEAM_03")

    # Agriculture pack
    if "agriculture" in industry or "farming" in industry:
        loc["industry_constraints"].append("Agriculture requires trust-based sourcing, timing, and handling logic.")
        if any(k in solution + " " + location for k in ["fresh", "vegetable", "packing", "warehouse", "collection"]):
            core["operational"]["score"] += 8
            core["operational"]["rule_triggers"].append("SLAGRI_02")
        if not any(k in partners for k in ["cooperative", "farmer", "supplier"]):
            core["operational"]["score"] -= 8
            loc["contradictions"].append("Agriculture model lacks a clear field-network or sourcing path.")

    # Tourism pack
    if "tourism" in industry or "hospitality" in industry:
        loc["industry_constraints"].append("Tourism demand may vary by season and month.")
        if "season" not in solution and "season" not in n["cost_structure"].lower():
            core["financial"]["score"] -= 7
            loc["contradictions"].append("Tourism model lacks seasonality logic.")

    for key in core:
        core[key]["score"] = max(0, min(core[key]["score"], 100))

    return core, loc


def apply_contradiction_checks(n, scored, loc):
    contradictions = []

    target = n["target_market"].lower()
    pricing = n["pricing"].lower()
    acquisition = n["acquisition"].lower()
    location = n["location_req"].lower()
    solution = n["solution"].lower()
    technology = n["technology"].lower()
    team = n["team_requirements"].lower()

    # premium pricing vs price-sensitive segment
    if any(k in target for k in ["students", "households", "small farmers", "sme"]) and "premium" in pricing:
        scored["market"]["score"] -= 6
        scored["financial"]["score"] -= 8
        contradictions.append("Pricing may be inconsistent with target affordability.")

    # too broad launch
    if any(k in solution + " " + location for k in ["nationwide", "all island", "all-island"]) and "pilot" not in solution:
        scored["operational"]["score"] -= 8
        contradictions.append("Launch scope appears too broad for early-stage execution.")

    # high revenue claim but no acquisition path
    if n["monthly_revenue"] > 300000 and not acquisition:
        scored["market"]["score"] -= 6
        scored["financial"]["score"] -= 8
        contradictions.append("Revenue ambition is not supported by customer acquisition logic.")

    # technically ambitious but no technical ownership
    if any(k in technology for k in ["platform", "app", "dashboard", "ai", "software"]) and not any(
        k in team for k in ["developer", "technical", "engineer", "cto"]
    ):
        scored["technical"]["score"] -= 10
        contradictions.append("Technical ambition is not backed by technical ownership.")

    # marketplace but no supplier side
    if n["business_model"] == "marketplace" and not n["partnerships"]:
        scored["operational"]["score"] -= 8
        contradictions.append("Marketplace model lacks a clear supplier or partner path.")

    for key in scored:
        scored[key]["score"] = max(0, min(scored[key]["score"], 100))

    loc["contradictions"].extend(contradictions)
    return scored, loc


def profile_from_score(score):
    if score >= 80:
        return "Strong"
    if score >= 60:
        return "Moderate"
    if score >= 40:
        return "Weak"
    return "Critical"


def calculate_confidence(n, loc):
    confidence = 70

    if n["primary_market"]:
        confidence += 5
    if n["pricing"]:
        confidence += 4
    if n["cost_structure"]:
        confidence += 4
    if n["partnerships"]:
        confidence += 4
    if n["location_req"]:
        confidence += 3
    if n["technology"]:
        confidence += 3

    confidence -= len(n["missing_fields"]) * 4
    confidence -= len(loc["contradictions"]) * 5

    return max(0, min(confidence, 100))


def compute_overall(scored):
    return round(
        scored["market"]["score"] * DIM_WEIGHTS["market"] +
        scored["financial"]["score"] * DIM_WEIGHTS["financial"] +
        scored["technical"]["score"] * DIM_WEIGHTS["technical"] +
        scored["operational"]["score"] * DIM_WEIGHTS["operational"]
    )


def verdict_from_score(score):
    if score >= 85:
        return "Highly Viable"
    if score >= 70:
        return "Viable"
    if score >= 50:
        return "Needs Improvement"
    return "Low Feasibility"


def readiness_from_scores(overall, confidence):
    if overall >= 80 and confidence >= 75:
        return "Launch Ready"
    if overall >= 70 and confidence >= 65:
        return "Pilot Ready"
    if overall >= 55:
        return "Validation Ready"
    return "Idea Stage"


def evaluate_business_idea(idea):
    n = normalize_idea(idea)
    scored = core_dimension_scoring(n)
    scored, loc = apply_sri_lanka_localization(n, scored)
    scored, loc = apply_contradiction_checks(n, scored, loc)

    overall_score = compute_overall(scored)
    confidence_score = calculate_confidence(n, loc)
    risk_adjusted_score = max(0, overall_score - (len(loc["contradictions"]) * 3))
    optimistic_score = min(100, overall_score + 5)

    verdict = verdict_from_score(overall_score)
    readiness_stage = readiness_from_scores(overall_score, confidence_score)

    strengths = []
    weaknesses = []
    risks = []
    recommendations = []

    for dim in ["market", "financial", "technical", "operational"]:
        strengths.extend(scored[dim]["strengths"][:3])
        weaknesses.extend(scored[dim]["weaknesses"][:3])
        risks.extend(scored[dim]["risks"][:3])
        recommendations.extend(scored[dim]["recommendations"][:3])

    recommendations.extend(loc["recommendations"])

    result = {
        "overall_score": overall_score,
        "risk_adjusted_score": risk_adjusted_score,
        "optimistic_score": optimistic_score,
        "confidence_score": confidence_score,
        "verdict": verdict,
        "readiness_stage": readiness_stage,

        "market_score": scored["market"]["score"],
        "financial_score": scored["financial"]["score"],
        "technical_score": scored["technical"]["score"],
        "operational_score": scored["operational"]["score"],

        "market_profile": profile_from_score(scored["market"]["score"]),
        "financial_profile": profile_from_score(scored["financial"]["score"]),
        "technical_profile": profile_from_score(scored["technical"]["score"]),
        "operational_profile": profile_from_score(scored["operational"]["score"]),

        "strengths": list(dict.fromkeys(strengths)),
        "weaknesses": list(dict.fromkeys(weaknesses)),
        "contradictions": list(dict.fromkeys(loc["contradictions"])),
        "risks": list(dict.fromkeys(risks)),
        "critical_assumptions": [
            "Target users will pay at the proposed local price.",
            "Operational partners and suppliers can be activated on time.",
            "Trust barriers can be reduced during the pilot stage.",
        ],
        "missing_critical_fields": n["missing_fields"],
        "recommendations": list(dict.fromkeys(recommendations)),

        "localization_applied": True,
        "localized_market_notes": loc["market_notes"],
        "localized_financial_constraints": loc["financial_constraints"],
        "localized_operational_risks": loc["operational_risks"],
        "localized_consumer_behavior_flags": loc["consumer_behavior_flags"],
        "localized_industry_constraints": loc["industry_constraints"],
        "localized_recommendations": list(dict.fromkeys(loc["recommendations"])),

        "dimensions": [
            {
                "dimension": "market",
                "score": scored["market"]["score"],
                "weight": DIM_WEIGHTS["market"],
                "summary": "Market feasibility reflects demand clarity, target specificity, competition awareness, trust path, and acquisition logic.",
                "profile": profile_from_score(scored["market"]["score"]),
                "key_assumptions": scored["market"]["assumptions"],
                "rule_triggers": scored["market"]["rule_triggers"],
                "strengths": scored["market"]["strengths"],
                "weaknesses": scored["market"]["weaknesses"],
                "risks": scored["market"]["risks"],
                "recommendations": scored["market"]["recommendations"],
            },
            {
                "dimension": "financial",
                "score": scored["financial"]["score"],
                "weight": DIM_WEIGHTS["financial"],
                "summary": "Financial feasibility reflects revenue logic, pricing realism, cost visibility, capital fit, and affordability constraints.",
                "profile": profile_from_score(scored["financial"]["score"]),
                "key_assumptions": scored["financial"]["assumptions"],
                "rule_triggers": scored["financial"]["rule_triggers"],
                "strengths": scored["financial"]["strengths"],
                "weaknesses": scored["financial"]["weaknesses"],
                "risks": scored["financial"]["risks"],
                "recommendations": scored["financial"]["recommendations"],
            },
            {
                "dimension": "technical",
                "score": scored["technical"]["score"],
                "weight": DIM_WEIGHTS["technical"],
                "summary": "Technical feasibility reflects implementation practicality, MVP scope, technical ownership, and maintenance realism.",
                "profile": profile_from_score(scored["technical"]["score"]),
                "key_assumptions": scored["technical"]["assumptions"],
                "rule_triggers": scored["technical"]["rule_triggers"],
                "strengths": scored["technical"]["strengths"],
                "weaknesses": scored["technical"]["weaknesses"],
                "risks": scored["technical"]["risks"],
                "recommendations": scored["technical"]["recommendations"],
            },
            {
                "dimension": "operational",
                "score": scored["operational"]["score"],
                "weight": DIM_WEIGHTS["operational"],
                "summary": "Operational feasibility reflects workflow, service scope, partnerships, logistics, and team capability.",
                "profile": profile_from_score(scored["operational"]["score"]),
                "key_assumptions": scored["operational"]["assumptions"],
                "rule_triggers": scored["operational"]["rule_triggers"],
                "strengths": scored["operational"]["strengths"],
                "weaknesses": scored["operational"]["weaknesses"],
                "risks": scored["operational"]["risks"],
                "recommendations": scored["operational"]["recommendations"],
            },
        ],
    }

    return result


def save_evaluation_for_idea(idea):
    result = evaluate_business_idea(idea)

    existing = FeasibilityEvaluation.query.filter_by(idea_id=idea.id).first()
    if existing:
        db.session.delete(existing)
        db.session.flush()

    evaluation = FeasibilityEvaluation(
        idea_id=idea.id,
        overall_score=result["overall_score"],
        risk_adjusted_score=result["risk_adjusted_score"],
        optimistic_score=result["optimistic_score"],
        confidence_score=result["confidence_score"],
        verdict=result["verdict"],
        readiness_stage=result["readiness_stage"],

        market_score=result["market_score"],
        financial_score=result["financial_score"],
        technical_score=result["technical_score"],
        operational_score=result["operational_score"],

        market_profile=result["market_profile"],
        financial_profile=result["financial_profile"],
        technical_profile=result["technical_profile"],
        operational_profile=result["operational_profile"],

        strengths=result["strengths"],
        weaknesses=result["weaknesses"],
        contradictions=result["contradictions"],
        risks=result["risks"],
        critical_assumptions=result["critical_assumptions"],
        missing_critical_fields=result["missing_critical_fields"],
        recommendations=result["recommendations"],

        localization_applied=result["localization_applied"],
        localized_market_notes=result["localized_market_notes"],
        localized_financial_constraints=result["localized_financial_constraints"],
        localized_operational_risks=result["localized_operational_risks"],
        localized_consumer_behavior_flags=result["localized_consumer_behavior_flags"],
        localized_industry_constraints=result["localized_industry_constraints"],
        localized_recommendations=result["localized_recommendations"],
    )

    db.session.add(evaluation)
    db.session.flush()

    for dim in result["dimensions"]:
        db.session.add(EvaluationDimension(
            evaluation_id=evaluation.id,
            dimension=dim["dimension"],
            score=dim["score"],
            weight=dim["weight"],
            summary=dim["summary"],
            profile=dim["profile"],
            key_assumptions=dim["key_assumptions"],
            rule_triggers=dim["rule_triggers"],
            strengths=dim["strengths"],
            weaknesses=dim["weaknesses"],
            risks=dim["risks"],
            recommendations=dim["recommendations"],
        ))

    idea.status = "evaluated"
    db.session.commit()
    db.session.refresh(evaluation)
    return evaluation