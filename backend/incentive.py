"""
incentive.py — Incentive calculation logic
Edit INCENTIVE_SLABS and BASE_SALARY_MAP here to adjust rates or add designations.
"""

# Incentive rate slabs per designation
# base  = % of base salary if store achieves >= 100% target
# excess = additional % per 1% over 100% achievement
INCENTIVE_SLABS = {
    "Store Manager":     {"base": 0.04,  "excess": 0.06},
    "Assistant Manager": {"base": 0.03,  "excess": 0.045},
    "Team Leader":       {"base": 0.025, "excess": 0.035},
    "Senior Executive":  {"base": 0.02,  "excess": 0.028},
    "Sales Executive":   {"base": 0.015, "excess": 0.022},
}

# Monthly base salary per designation (used to compute incentive amount)
BASE_SALARY_MAP = {
    "Store Manager":     65000,
    "Assistant Manager": 45000,
    "Team Leader":       35000,
    "Senior Executive":  28000,
    "Sales Executive":   22000,
}


def compute_incentive(emp: dict, store: dict) -> tuple:
    """
    Compute incentive fields for one employee given their store's performance.

    Returns:
        (incentive_type, incentive_amount, is_active, achievement_pct)

    Rules:
        - Employee must have active_days >= 24 to be eligible
        - Store must achieve >= 100% of target
        - Super Achiever  : achievement >= 120%
        - Achiever        : achievement >= 100%
        - Non-Achiever    : achievement <  100%
    """
    designation = emp.get("designation", "")
    active_days = int(emp.get("active_days", 0))
    target      = float(store.get("target_amt",   1) or 1)
    achieved    = float(store.get("achieved_amt", 0) or 0)
    achievement = achieved / target if target else 0

    is_active = active_days >= 24

    if   achievement >= 1.2: incentive_type = "Super Achiever"
    elif achievement >= 1.0: incentive_type = "Achiever"
    else:                    incentive_type = "Non-Achiever"

    incentive_amount = 0
    if achievement >= 1.0 and is_active and designation in INCENTIVE_SLABS:
        slab             = INCENTIVE_SLABS[designation]
        base_sal         = BASE_SALARY_MAP.get(designation, 0)
        incentive_amount = base_sal * slab["base"]
        if achievement > 1.0:
            incentive_amount += base_sal * slab["excess"] * (achievement - 1.0)
        incentive_amount = round(incentive_amount)

    return incentive_type, incentive_amount, is_active, round(achievement, 4)
