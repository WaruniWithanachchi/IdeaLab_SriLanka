"""
Unit Tests — Evaluation Engine (FR3)
Verifies rule-based scoring logic is transparent and deterministic.
"""

import pytest
from unittest.mock import MagicMock
from app.services.evaluation_engine import EvaluationEngine, DIMENSION_WEIGHTS


@pytest.fixture
def engine():
    return EvaluationEngine()


def make_idea(**kwargs):
    """Create a mock BusinessIdea object."""
    defaults = {
        'biz_name': 'TestBiz', 'industry': 'Technology & Software',
        'problem': 'A real problem', 'solution': 'A tech platform solution with software and api',
        'uvp': 'Unique sustainable approach only available here',
        'primary_market': 'Urban professionals in Colombo aged 25-40 who need this',
        'secondary_market': 'Students in university areas',
        'market_size': '50,000 potential customers',
        'acquisition': 'Social media and referrals',
        'competition': 'Current competitors focus on speed not quality',
        'revenue_streams': '["Service Fees","Subscription Model"]',
        'pricing': '15% commission + LKR 500/month',
        'monthly_revenue': 250000.0,
        'break_even': '12 months',
        'cost_structure': 'Salaries 40%, Tech 20%, Marketing 25%, Ops 15%',
        'capital': 2000000.0,
        'team': '5 members: 2 developers, 1 marketer, 1 manager, 1 operations',
        'technology': 'React app, Node backend, AWS cloud infrastructure',
        'partnerships': 'Payment gateway, restaurant partners',
        'location_req': 'Central Colombo hub',
    }
    defaults.update(kwargs)
    obj = MagicMock()
    for k, v in defaults.items():
        setattr(obj, k, v)
    return obj


class TestDimensionWeights:
    def test_weights_sum_to_one(self):
        total = sum(DIMENSION_WEIGHTS.values())
        assert abs(total - 1.0) < 0.001, f"Weights sum to {total}, expected 1.0"

    def test_market_is_highest_weight(self):
        assert DIMENSION_WEIGHTS['market'] == max(DIMENSION_WEIGHTS.values())


class TestMarketEvaluation:
    def test_full_market_data_scores_high(self, engine):
        idea = make_idea()
        result = engine._evaluate_market(idea)
        assert result.score >= 70

    def test_missing_market_data_scores_low(self, engine):
        idea = make_idea(primary_market='', market_size='', competition='', acquisition='')
        result = engine._evaluate_market(idea)
        assert result.score < 40

    def test_uvp_with_differentiator_adds_points(self, engine):
        idea_with = make_idea(uvp='unique sustainable solution only in market')
        idea_without = make_idea(uvp='we sell products')
        r_with = engine._evaluate_market(idea_with)
        r_without = engine._evaluate_market(idea_without)
        assert r_with.score >= r_without.score


class TestFinancialEvaluation:
    def test_full_financial_data_scores_well(self, engine):
        idea = make_idea()
        result = engine._evaluate_financial(idea)
        assert result.score >= 60

    def test_no_capital_loses_points(self, engine):
        idea = make_idea(capital=None, monthly_revenue=None)
        result = engine._evaluate_financial(idea)
        assert result.score < 50

    def test_break_even_3_months_scores_higher_than_24(self, engine):
        idea_fast = make_idea(break_even='3 months')
        idea_slow = make_idea(break_even='24+ months')
        r_fast = engine._evaluate_financial(idea_fast)
        r_slow = engine._evaluate_financial(idea_slow)
        assert r_fast.score > r_slow.score


class TestTechnicalEvaluation:
    def test_tech_details_score_well(self, engine):
        idea = make_idea()
        result = engine._evaluate_technical(idea)
        assert result.score >= 55

    def test_industry_risk_applied(self, engine):
        idea_tech = make_idea(industry='Technology & Software')
        idea_agri = make_idea(industry='Agriculture & Farming')
        r_tech = engine._evaluate_technical(idea_tech)
        r_agri = engine._evaluate_technical(idea_agri)
        # Tech industry has higher multiplier → should score same or higher
        assert r_tech.score >= r_agri.score


class TestOverallEvaluation:
    def test_full_idea_gets_viable_verdict(self, engine):
        idea = make_idea()
        result = engine.evaluate(idea)
        assert result.overall_score >= 60
        assert result.verdict in ['Viable', 'Highly Viable', 'Needs Work']

    def test_empty_idea_gets_low_score(self, engine):
        idea = make_idea(
            primary_market='', market_size='', competition='',
            capital=None, monthly_revenue=None, revenue_streams='[]',
            team='', technology='', partnerships='',
        )
        result = engine.evaluate(idea)
        assert result.overall_score < 55

    def test_result_has_all_dimensions(self, engine):
        idea = make_idea()
        result = engine.evaluate(idea)
        assert result.market is not None
        assert result.financial is not None
        assert result.technical is not None
        assert result.operational is not None
        assert result.team is not None

    def test_weighted_average_is_correct(self, engine):
        idea = make_idea()
        result = engine.evaluate(idea)
        df = result.dimension_scores_df
        expected = (df['score'] * df['weight']).sum()
        assert abs(result.overall_score - expected) < 0.1

    def test_strengths_and_risks_populated(self, engine):
        idea = make_idea()
        result = engine.evaluate(idea)
        assert len(result.strengths) > 0
        assert len(result.risks) > 0


class TestNLPService:
    def test_industry_classification(self):
        from app.services.nlp_service import NLPService
        nlp = NLPService()
        result = nlp.analyze('We build a mobile app platform for food delivery')
        assert result['industry'] in ['Food & Beverage', 'Technology & Software', 'Logistics']

    def test_keyword_extraction(self):
        from app.services.nlp_service import NLPService
        nlp = NLPService()
        result = nlp.analyze('sustainable food delivery platform using electric vehicles')
        assert 'keywords' in result
        assert len(result['keywords']) > 0

    def test_empty_text_returns_none(self):
        from app.services.nlp_service import NLPService
        nlp = NLPService()
        result = nlp.analyze('')
        assert result['keywords'] == []
