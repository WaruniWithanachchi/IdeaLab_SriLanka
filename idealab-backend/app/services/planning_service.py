"""
IdeaLab Sri Lanka — Venture Planning Service
============================================
FR4: Venture Planning & Documentation Support

Converts evaluation results → structured planning artifacts.
Uses Jinja2 templates for document generation.
Produces PDF and DOCX output.
"""
import os
import io
from datetime import datetime
from typing import Optional
from jinja2 import Template

# ─── Template strings (in-memory, no file system required) ───────────────────

EXEC_SUMMARY_TEMPLATE = Template("""
{{ business_name }} is a {{ industry }}-focused venture addressing the problem of {{ problem_brief }}.
The solution — {{ solution_brief }} — targets {{ primary_market_brief }}.

Based on the IdeaLab Sri Lanka feasibility evaluation (score: {{ overall_score }}/100, verdict: {{ verdict }}),
the business demonstrates {{ strength_summary }}. Key areas for development include {{ weakness_summary }}.

Revenue will be generated through {{ revenue_streams }} with a projected break-even of {{ break_even }}.
An initial capital investment of LKR {{ capital_formatted }} is required.
""".strip())

MISSION_TEMPLATE = Template(
    "To {{ solution_verb }} {{ primary_market_brief }} by providing {{ uvp_brief }} through "
    "innovative {{ industry }} solutions tailored to the Sri Lankan market."
)

VISION_TEMPLATE = Template(
    "To become the leading {{ industry }} platform in Sri Lanka, empowering {{ primary_market_brief }} "
    "with accessible, impactful solutions by {{ vision_year }}."
)

MILESTONE_PHASES = [
    {'phase': 1, 'title': 'Foundation & MVP',          'timeline': 'Months 1–3',   'actions': ['Team formation', 'MVP development', 'Initial testing', 'Pilot partnerships']},
    {'phase': 2, 'title': 'Launch & Validation',       'timeline': 'Months 4–6',   'actions': ['Soft launch', 'Customer feedback loop', 'Marketing activation', 'Refine pricing']},
    {'phase': 3, 'title': 'Growth & Scaling',          'timeline': 'Months 7–12',  'actions': ['Market expansion', 'Team scaling', 'Partnership growth', 'Revenue optimisation']},
    {'phase': 4, 'title': 'Expansion & Sustainability', 'timeline': 'Months 13–18', 'actions': ['Geographic expansion', 'Product diversification', 'Series A preparation', 'Operational maturity']},
]


def _truncate(text: str, max_len: int = 60) -> str:
    if not text:
        return ''
    return text[:max_len].rstrip() + ('…' if len(text) > max_len else '')


def _format_number(val) -> str:
    try:
        return f'{float(val):,.0f}'
    except (ValueError, TypeError):
        return '0'


def generate_plan(idea_data: dict, eval_data: dict) -> dict:
    """Convert idea + evaluation data into a structured venture plan."""
    dims        = eval_data.get('dimensions', [])
    strengths   = [s for d in dims for s in (d.get('strengths') or [])]
    weaknesses  = [w for d in dims for w in (d.get('weaknesses') or [])]
    all_recs    = [r for d in dims for r in (d.get('recommendations') or [])]
    revenue_str = ', '.join(idea_data.get('revenue_streams') or []) or 'multiple streams'
    vision_year = datetime.now().year + 5

    exec_summary = EXEC_SUMMARY_TEMPLATE.render(
        business_name       = idea_data.get('business_name', 'This venture'),
        industry            = idea_data.get('industry', 'technology'),
        problem_brief       = _truncate(idea_data.get('problem', ''), 80),
        solution_brief      = _truncate(idea_data.get('solution', ''), 80),
        primary_market_brief= _truncate(idea_data.get('primary_market', ''), 60),
        overall_score       = eval_data.get('overall_score', 0),
        verdict             = eval_data.get('verdict', ''),
        strength_summary    = _truncate(strengths[0] if strengths else 'solid fundamentals', 80),
        weakness_summary    = _truncate(weaknesses[0] if weaknesses else 'execution risk', 80),
        revenue_streams     = revenue_str,
        break_even          = idea_data.get('break_even', 'TBD'),
        capital_formatted   = _format_number(idea_data.get('capital_required', 0)),
    )

    mission = MISSION_TEMPLATE.render(
        solution_verb        = 'empower',
        primary_market_brief = _truncate(idea_data.get('primary_market', 'customers'), 50),
        uvp_brief            = _truncate(idea_data.get('uvp', 'unique solutions'), 60),
        industry             = idea_data.get('industry', 'technology'),
    )

    vision = VISION_TEMPLATE.render(
        industry             = idea_data.get('industry', 'technology'),
        primary_market_brief = _truncate(idea_data.get('primary_market', 'entrepreneurs'), 40),
        vision_year          = vision_year,
    )

    # Financial projections (simple linear model for illustration)
    monthly_rev = float(idea_data.get('monthly_revenue') or 0)
    projections = {}
    for m in range(1, 13):
        growth_factor = 1 + (m - 1) * 0.08   # 8% MoM growth assumption
        rev   = monthly_rev * growth_factor
        costs = monthly_rev * 0.65 * growth_factor + float(idea_data.get('capital_required') or 0) / 18
        projections[f'month_{m}'] = {
            'revenue':  round(rev, 2),
            'costs':    round(costs, 2),
            'profit':   round(rev - costs, 2),
            'label':    f'Month {m}',
        }

    kpis = [
        {'kpi': 'Monthly Active Users (MAU)', 'target': 'Month 3: 500 | Month 6: 2,000 | Month 12: 10,000'},
        {'kpi': 'Revenue (LKR/month)',         'target': f'Target: {_format_number(monthly_rev)}'},
        {'kpi': 'Customer Acquisition Cost',   'target': 'Benchmark: < LKR 1,500'},
        {'kpi': 'Net Promoter Score',          'target': '>= 40'},
        {'kpi': 'Break-even',                  'target': idea_data.get('break_even', 'TBD')},
    ]

    return {
        'exec_summary':    exec_summary,
        'mission':         mission,
        'vision':          vision,
        'value_props':     [idea_data.get('uvp', '')] + strengths[:3],
        'customer_segs':   [idea_data.get('primary_market', ''), idea_data.get('secondary_market', '')],
        'channels':        ['Digital marketing', 'Partnerships', 'Word of mouth', 'Social media'],
        'revenue_sources': idea_data.get('revenue_streams', []),
        'cost_items':      [idea_data.get('cost_structure', 'To be detailed')],
        'key_partners':    [idea_data.get('partnerships', 'To be identified')],
        'key_activities':  [idea_data.get('solution', ''), 'Marketing', 'Operations', 'Customer support'],
        'key_resources':   [idea_data.get('team_requirements', ''), idea_data.get('technology', '')],
        'milestones':      MILESTONE_PHASES,
        'kpis':            kpis,
        'projections':     projections,
    }


def generate_pdf_bytes(idea_data: dict, plan_data: dict, eval_data: dict) -> bytes:
    """Generate PDF feasibility report using ReportLab."""
    try:
        from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
        from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
        from reportlab.lib.pagesizes import A4
        from reportlab.lib import colors
        from reportlab.lib.units import cm

        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=2*cm, bottomMargin=2*cm)
        styles = getSampleStyleSheet()

        primary_color = colors.HexColor('#1B4F9B')
        secondary_color = colors.HexColor('#E85D26')

        heading1 = ParagraphStyle('H1', parent=styles['Heading1'], textColor=primary_color, fontSize=18, spaceAfter=12)
        heading2 = ParagraphStyle('H2', parent=styles['Heading2'], textColor=primary_color, fontSize=13, spaceAfter=8)
        body     = ParagraphStyle('Body', parent=styles['Normal'],  fontSize=10, spaceAfter=6, leading=14)
        sub      = ParagraphStyle('Sub',  parent=styles['Normal'],  fontSize=9,  textColor=colors.grey)

        story = []

        # Cover
        story.append(Paragraph('IdeaLab Sri Lanka', ParagraphStyle('Brand', parent=heading1, fontSize=22, textColor=secondary_color)))
        story.append(Paragraph('Feasibility Evaluation Report', heading1))
        story.append(Spacer(1, 0.3*cm))
        story.append(Paragraph(idea_data.get('business_name', 'Business Idea'), heading1))
        story.append(Paragraph(f"Overall Score: {eval_data.get('overall_score', 0)}/100 — {eval_data.get('verdict', '')}", body))
        story.append(Paragraph(f"Generated: {datetime.now().strftime('%d %B %Y, %H:%M')}", sub))
        story.append(Spacer(1, 0.5*cm))

        # Executive Summary
        story.append(Paragraph('Executive Summary', heading2))
        story.append(Paragraph(plan_data.get('exec_summary', ''), body))
        story.append(Spacer(1, 0.4*cm))

        # Dimension scores table
        story.append(Paragraph('Feasibility Scores', heading2))
        dims = eval_data.get('dimensions', [])
        table_data = [['Dimension', 'Score', 'Weight', 'Weighted Score']]
        for d in dims:
            table_data.append([
                d.get('dimension', '').title(),
                f"{d.get('score', 0)}/100",
                f"{d.get('weight', 0) * 100:.0f}%",
                f"{d.get('score', 0) * d.get('weight', 0):.1f}",
            ])
        table_data.append(['OVERALL', f"{eval_data.get('overall_score', 0)}/100", '100%', f"{eval_data.get('overall_score', 0):.1f}"])

        t = Table(table_data, colWidths=[5*cm, 3*cm, 3*cm, 4*cm])
        t.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), primary_color),
            ('TEXTCOLOR', (0,0), (-1,0), colors.white),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('FONTSIZE', (0,0), (-1,-1), 9),
            ('GRID', (0,0), (-1,-1), 0.5, colors.lightgrey),
            ('BACKGROUND', (0,-1), (-1,-1), colors.HexColor('#F0F4FF')),
            ('FONTNAME', (0,-1), (-1,-1), 'Helvetica-Bold'),
            ('ROWBACKGROUNDS', (0,1), (-1,-2), [colors.white, colors.HexColor('#F8FAFC')]),
        ]))
        story.append(t)
        story.append(Spacer(1, 0.5*cm))

        # Milestones
        story.append(Paragraph('Venture Roadmap', heading2))
        for m in plan_data.get('milestones', []):
            story.append(Paragraph(f"Phase {m['phase']}: {m['title']} ({m['timeline']})", ParagraphStyle('MP', parent=body, fontName='Helvetica-Bold')))
            for action in m.get('actions', []):
                story.append(Paragraph(f"• {action}", body))
            story.append(Spacer(1, 0.2*cm))

        doc.build(story)
        return buffer.getvalue()

    except ImportError:
        # Graceful degradation if reportlab not installed
        return b'PDF generation requires reportlab library.'


def generate_docx_bytes(idea_data: dict, plan_data: dict, eval_data: dict) -> bytes:
    """Generate DOCX venture plan using python-docx."""
    try:
        from docx import Document
        from docx.shared import Pt, RGBColor

        doc = Document()
        primary = RGBColor(0x1B, 0x4F, 0x9B)
        orange  = RGBColor(0xE8, 0x5D, 0x26)

        # Title
        title = doc.add_heading('IdeaLab Sri Lanka — Venture Plan', 0)
        title.runs[0].font.color.rgb = primary

        doc.add_heading(idea_data.get('business_name', 'Business Idea'), 1)
        doc.add_paragraph(f"Overall Feasibility Score: {eval_data.get('overall_score', 0)}/100 — {eval_data.get('verdict', '')}")
        doc.add_paragraph(f"Generated: {datetime.now().strftime('%d %B %Y')}")

        doc.add_heading('Executive Summary', 2)
        doc.add_paragraph(plan_data.get('exec_summary', ''))

        doc.add_heading('Mission & Vision', 2)
        p = doc.add_paragraph()
        r = p.add_run('Mission: ')
        r.bold = True
        p.add_run(plan_data.get('mission', ''))
        p = doc.add_paragraph()
        r = p.add_run('Vision: ')
        r.bold = True
        p.add_run(plan_data.get('vision', ''))

        doc.add_heading('Feasibility Dimension Scores', 2)
        table = doc.add_table(rows=1, cols=4)
        table.style = 'Table Grid'
        hdr = table.rows[0].cells
        for i, h in enumerate(['Dimension', 'Score', 'Weight', 'Summary']):
            hdr[i].text = h
        for d in eval_data.get('dimensions', []):
            row = table.add_row().cells
            row[0].text = d.get('dimension', '').title()
            row[1].text = f"{d.get('score', 0)}/100"
            row[2].text = f"{d.get('weight', 0)*100:.0f}%"
            row[3].text = d.get('summary', '')[:100]

        doc.add_heading('Venture Roadmap', 2)
        for m in plan_data.get('milestones', []):
            doc.add_heading(f"Phase {m['phase']}: {m['title']} ({m['timeline']})", 3)
            for action in m.get('actions', []):
                doc.add_paragraph(action, style='List Bullet')

        doc.add_heading('Key Performance Indicators', 2)
        for kpi in plan_data.get('kpis', []):
            p = doc.add_paragraph()
            p.add_run(kpi['kpi'] + ': ').bold = True
            p.add_run(kpi['target'])

        buffer = io.BytesIO()
        doc.save(buffer)
        return buffer.getvalue()

    except ImportError:
        return b'DOCX generation requires python-docx library.'
