[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Twin Lobe Roots Vacuum Booster: When and How to Add One

1 December 202610 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Add a twin lobe Roots booster when your backing pump cannot reach or hold the vacuum the process needs, or its speed collapses below about 50 mbar. Choose a booster with about 3 to 10 times the backing pump's speed, check its allowed differential pressure, and give it a bypass valve, variable-speed drive or pressure switch so it never overloads. Condense vapours before the booster where you can.

SEMCO designs and builds this

[Distillation Columns manufacturer in Pune, India](https://semcogroups.com/process/equipment/distillation-column)

Specifications, sizes we build, and a budget quote for your duty.

[View Distillation Columns](https://semcogroups.com/process/equipment/distillation-column)

Distillation columns and systems leaflet

Packed and tray columns, internals, vacuum operation and complete skids.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/distillation).

Download PDF

## Distillation columns and systems leaflet

PDF, 4 pages

Email

Phone or WhatsApp (optional)

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

01. [When should you add a Roots booster?](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#when-should-you-add-a-roots-booster)
02. [How a booster works in a staged system](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#how-a-booster-works-in-a-staged-system)
03. [How to size a Roots booster: worked example](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#how-to-size-a-roots-booster-worked-example)
04. [What staging ratio should you choose?](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#what-staging-ratio-should-you-choose)
05. [How do you protect a Roots booster?](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#how-do-you-protect-a-roots-booster)
06. [Where should the condenser go?](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#where-should-the-condenser-go)
07. [Booster with which backing pump?](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#booster-with-which-backing-pump)
08. [Retrofit checklist: adding a booster to an existing system](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#retrofit-checklist-adding-a-booster-to-an-existing-system)
09. [Common problems after adding a booster](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#common-problems-after-adding-a-booster)
10. [Bottom line](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#bottom-line)
11. [Frequently asked questions](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add#faq)

> **Key takeaways**
>
> - Add a booster when the backing pump cannot reach or hold the working vacuum, or when pump-down below about 50 mbar is too slow.
> - Pick a booster with about **3–10 times** the backing pump's speed; **4:1 to 6:1** is a common start.
> - Respect the booster's **allowable differential pressure** with a bypass valve, variable-speed drive or a cut-in pressure switch.
> - **Condense vapour** before the booster where you can, and never let liquid reach it.

A twin lobe Roots booster is two figure-eight rotors turning in opposite directions without touching each other or the casing. On its own it cannot discharge to atmosphere. Put it in front of a backing pump, though, and it multiplies the pumping speed at low pressure several times over.

Many Indian plants run reactors, dryers and distillation columns on a single liquid ring or rotary vane pump. When a new product needs deeper vacuum, or a batch dryer takes too long, the usual question is: do we need a bigger pump, or can we add a booster? This guide answers when a booster makes sense and walks through sizing one step by step.

## When should you add a Roots booster?

Add one when the limit is **speed at low pressure**, not total capacity at high pressure.

| Situation | Booster helps? | Why |
| --- | --- | --- |
| Liquid ring pump stuck at 40–60 mbar, process needs 5–20 mbar | **Yes** | The booster does the low-pressure work; the liquid ring pump stays in its comfortable range |
| Dryer takes hours to go from 50 mbar to 5 mbar | **Yes** | Booster speed is highest exactly in this range |
| Distillation needs more throughput at the same vacuum | **Yes** | More speed at the working pressure means more vapour handled |
| Pump-down from atmosphere to 200 mbar is slow | **No** | The booster is bypassed or idle here; buy more backing speed |
| Gas carries liquid slugs or heavy powder | **No**, not until you fix that | Rotors run at small clearances and do not tolerate liquid |
| Backing pump is undersized for the gas load even at its best pressure | **Partly** | You may need both a booster and more backing capacity |

> **Rule of thumb.** If your backing pump's speed curve is falling steeply at the pressure you need, a booster will help. If it is still flat there, the backing pump is not your limit; look for leaks or vapour load first.

## How a booster works in a staged system

The booster moves gas from its inlet to its outlet without internal compression. The backing pump holds the booster's outlet at a higher pressure, and the pressure rise across the booster comes from gas flowing back from the outlet into each rotor pocket as it opens.

Two numbers describe this:

- **Zero-flow compression ratio _K_ 0**: the highest outlet-to-inlet pressure ratio the booster can hold with no net flow. It depends on gas, pressure and speed; the maker's curve gives it, and values of roughly 10–40 in the 1–10 mbar range are typical for air.
- **Allowable differential pressure Δ_p_ _m_ _a_ _x_**: the largest outlet minus inlet pressure the booster can take without overheating. SEMCO's twin lobe range lists 50–80 mbar for the smaller models down to 20–40 mbar for the largest, on the [vacuum products page](https://semcogroups.com/vacuum).

The back-flow heats the rotors. That is why differential pressure, not suction pressure, is the main limit on a booster.

## How to size a Roots booster: worked example

Here is a step-by-step sizing for a **hypothetical** vacuum dryer. Swap in your own numbers.

**Duty:** a dryer must run at **10 mbar** with a non-condensable plus residual vapour load (after its condenser) of **8,000 mbar·m³/h**. The plant has a liquid ring pump that, from its curve, gives about **160 m³/h at 50 mbar** with its current seal water.

### Step 1: Speed needed at the working pressure

_S_ _n_ _e_ _e_ _d_ _e_ _d_=_Q__p_=8,00010=800 m3/h

### Step 2: Where should the backing pump work?

The backing pump must carry the same gas load at the booster's outlet pressure:

_p_ _o_ _u_ _t_=_Q__S_ _V_

A liquid ring pump's real limit is the vapour pressure of its seal liquid. Water at 30 °C has a vapour pressure of about 42 mbar, so with warm cooling water the pump should work comfortably above that, here at **50 mbar**:

_S_ _V_=8,00050=160 m3/h

That matches the existing pump. Good.

### Step 3: Check differential pressure

Δ _p_ =_p_ _o_ _u_ _t_−_p_ _i_ _n_=50−10=40 mbar

So the booster must allow at least 40 mbar continuous. A model with a 30–60 mbar band is acceptable; one rated 20–40 mbar would be at its limit.

### Step 4: Choose booster displacement

Try a **1,200 m³/h** booster. The staging ratio is:

_S_ _B__S_ _V_=1,200160=7.5

A common approximation for the effective speed of the pair is:

_S_ _e_ _f_ _f_≈_S_ _B_·_K_ 0_K_ 0+_S_ _B_/_S_ _V_

With _K_ 0≈30 from a typical curve at this pressure:

_S_ _e_ _f_ _f_≈1,200×3030+7.5=960 m3/h

That is above the 800 m³/h needed, with about 20% margin. The real compression ratio is 50/10=5, well inside _K_ 0, so the booster is not working near its limit.

### Step 5: Check the result

| Check | Value | OK? |
| --- | --- | --- |
| Effective speed at 10 mbar | about 960 m³/h | Yes, above 800 |
| Backing pump pressure | 50 mbar | Yes, above seal-water cavitation |
| Differential pressure | 40 mbar | Yes, within a 30–60 mbar band |
| Staging ratio | 7.5:1 | Yes, but needs bypass or drive protection at start-up |
| Motor power | from maker's data at 40 mbar Δp | Confirm |

Use the maker's actual _K_ 0 and speed curves for your gas. Solvent vapours have different compression behaviour from air, and the booster's own temperature limit also applies.

Distillation columns for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Twin%20Lobe%20Roots%20Vacuum%20Booster%3A%20When%20and%20How%20to%20Add%20One) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Twin%20Lobe%20Roots%20Vacuum%20Booster%3A%20When%20and%20How%20to%20Add%20One.)

## What staging ratio should you choose?

| Ratio _S_ _B_/_S_ _V_ | Effect | Use when |
| --- | --- | --- |
| 2:1 to 3:1 | Modest gain; booster can cut in early | Small upgrade; high gas loads at moderate vacuum |
| 4:1 to 6:1 | Good balance; the usual starting point | Most dryer, reactor and distillation upgrades |
| 8:1 to 10:1 | Highest speed at low pressure | Deep vacuum, light gas loads; needs VFD or bypass |
| Above 10:1 | Diminishing return; overheating risk | Usually a second booster stage is better |

## How do you protect a Roots booster?

Most booster failures come from overheating or liquid, both preventable.

### Control the differential pressure

Pick one of these:

1. **Internal bypass (overflow) valve.** A spring- or weight-loaded valve opens when differential pressure gets too high, letting gas recirculate. The booster can then start with the backing pump. Simple and robust.
2. **Variable-speed drive (VFD).** Runs the booster slowly at high pressure and speeds it up as pressure falls. Also lets you trim speed to the process. Check the motor is rated for inverter duty.
3. **Cut-in pressure switch.** Keeps the booster off until the inlet falls to its allowable start pressure. Cheapest, but pump-down is slower because the booster idles longer.

### Keep liquid and solids out

- Knock-out pot or separator ahead of the booster, with level alarm
- Inlet strainer or filter for powder duty (dryers, Nauta and RVPD service)
- Piping that drains away from the booster, not towards it
- Condensate drains on any low point

### Watch temperature

- Discharge temperature sensor with trip
- Inter-stage cooler or condenser if discharge gas is hot or carries vapour
- Motor and gearbox oil temperature checks in the shift round

### Solvent and hazardous areas

- Shaft seal suited to the duty (mechanical seal, or canned or magnetic drive for toxic gases)
- Nitrogen purge on seals for flammable solvent service, where the safety study calls for it
- Motor, instruments and earthing to match the area classification

## Where should the condenser go?

Put the main condenser **before** the booster whenever the coolant is cold enough. Every kilogram of vapour you condense upstream is gas the booster and backing pump never see.

The coolant must be colder than the vapour's saturation temperature at the working pressure. For water:

| Pressure (mbar) | Water saturation temperature (°C, approx.) | Coolant you need |
| --- | --- | --- |
| 50 | 33 | Cooling tower water may just work |
| 20 | 17.5 | Chilled water |
| 10 | 7 | Chilled water or brine |
| 5 | about −2.5 (ice) | Brine or a cold trap |

If the coolant cannot reach these temperatures, condense **between** the booster and backing pump instead, where the pressure is higher and the dew point is warmer. This "inter-condenser" layout is common in [high vacuum distillation](https://semcogroups.com/process/equipment/high-vacuum-distillation) and solvent recovery. Our guide to [sizing condensers for high vacuum systems](https://semcogroups.com/blog/sizing-condensers-high-vacuum-distillation-systems) covers the heat-transfer side.

## Booster with which backing pump?

| Backing pump | Typical booster outlet pressure | Strengths | Watch for |
| --- | --- | --- | --- |
| Liquid ring | 30–60 mbar, set by seal-liquid temperature | Handles wet gas and some carryover; condenses vapour | Seal water temperature and effluent |
| Dry screw | A few mbar to tens of mbar | No oil or water in gas path; good for solvent recovery | Powder and polymerising vapours |
| Oil-sealed rotary vane | Below 1 mbar to a few mbar | Low cost on clean gas | Vapour reaching the oil |

SEMCO offers integrated packages that combine its dry screw pumps with twin lobe boosters. For a fuller comparison of booster packages against single rotary vane pumps, see [rotary vane vs twin lobe Roots booster](https://semcogroups.com/blog/rotary-vane-vs-twin-lobe-roots-vacuum-booster), and for the backing pump choice, [dry screw vs liquid ring](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison).

## Retrofit checklist: adding a booster to an existing system

- Record the backing pump's actual speed curve at site seal-water temperature, not the catalogue curve
- Measure the real gas load with a rate-of-rise test and process data
- Find leaks first; a booster cannot outrun a large leak
- Choose booster size and staging ratio; confirm Δ _p_ at the working point
- Decide differential pressure protection: bypass valve, VFD or pressure switch
- Locate the condenser (before the booster, or between booster and backing pump)
- Add a knock-out pot, strainer and drains
- Size interconnecting pipe at least as large as the booster flanges, and keep it short
- Add gauges at the vessel, booster inlet and booster outlet
- Update interlocks: booster trips on high discharge temperature, backing pump trip and high level in the knock-out pot
- Check motor supply, starter and area classification

## Common problems after adding a booster

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Booster trips on high temperature | Differential pressure too high; cut-in too early | Lower cut-in pressure, add bypass or VFD, check backing pump speed |
| Vacuum barely improved | Leak or vapour load dominates; backing pump undersized | Rate-of-rise test; improve condenser; check backing pump curve |
| Liquid ring pump cavitating (noise, vibration) | Booster pushing outlet pressure too low for seal-water temperature | Cool seal water, open a small air bleed to the liquid ring pump, or reduce booster speed |
| Oil found in booster chamber | Gearbox seal or vent problem | Check seals and gearbox vent |
| Powder in booster | No strainer or failed filter | Add inlet filtration; clean and inspect rotors |

## Bottom line

A twin lobe Roots booster is the cheapest way to multiply pumping speed below about 50 mbar. Add one when your backing pump's speed collapses at the pressure you need, size it at about 4–6 times the backing pump's speed as a start, keep the differential pressure within the maker's limit with a bypass valve or VFD, and condense vapour before it reaches the pumps.

SEMCO makes [twin lobe vacuum boosters](https://semcogroups.com/vacuum) from 200 to 3,600 m³/h along with dry screw, rotary vane and liquid ring pumps, and designs complete vacuum systems for its [high vacuum distillation](https://semcogroups.com/process/equipment/high-vacuum-distillation), [solvent recovery](https://semcogroups.com/process/technology/solvent-recovery) and [RVPD dryer](https://semcogroups.com/process/equipment/rvpd) installations. Send us your working pressure, gas load and existing pump details, and we will help you size the right booster.

## Frequently asked questions

When do I need a Roots vacuum booster?

When the process needs a lower pressure or a faster pump-down than your backing pump can give, typically below about 30–50 mbar with a liquid ring pump or below a few mbar with a rotary vane or dry screw pump. It is also the cheapest way to add pumping speed at low pressure without buying a much larger backing pump.

What size Roots booster should I use with my backing pump?

A booster with about 3 to 10 times the backing pump's speed is common, with 4:1 to 6:1 a typical starting point. Higher ratios give more speed at low pressure but need a longer cut-in delay or a variable-speed drive. Always check the result against the booster's allowable differential pressure at your working point.

Can a Roots booster start at atmospheric pressure?

Only if it is protected by an internal bypass (overflow) valve, a variable-speed drive or a fluid coupling. Without these it must stay off until the backing pump has lowered the pressure to the booster's cut-in pressure, usually set by a pressure switch.

Can a Roots booster handle solvent or water vapour?

The booster passes vapour through without contaminating it, because its chamber is dry. The problem is downstream: the compressed vapour must be condensed or handled by the backing pump. Condensing vapour before the booster, or between the booster and backing pump, is usually the best design. Liquid slugs must never reach the booster.

Who makes twin lobe vacuum boosters in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), with factories in Talawade (Pune), Indapur and Solapur, makes twin lobe vacuum booster pumps from 200 to 3,600 m³/h with differential pressures of 20 to 80 mbar depending on model, and integrated packages combining its dry screw pumps with twin lobe boosters.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Roots Vacuum BoosterTwin Lobe BoosterVacuum System DesignLiquid Ring Vacuum PumpDry Screw Vacuum PumpVacuum Distillation

## Need this engineered for your plant?

SEMCO's process engineers design, fabricate and commission evaporators, dryers, reactors, distillation columns, vacuum systems and turnkey ZLD plants. Share your process data and get a technical proposal.

[Request a Quote](https://semcogroups.com/contact) [Call +91 96840 11611](tel:+919684011611) [Free Engineering Tools](https://semcogroups.com/tools)

SEMCORP Process Notes

New engineering guides, free tools and plant lessons on evaporators, ZLD, reactors and process equipment. Every two weeks, no spam.

Work email

Website

Subscribe [Or subscribe on LinkedIn](https://www.linkedin.com/newsletters/7528133810698424320/)

Follow SEMCO

Short engineering posts, plant photos and new free tools, every weekday.

[Follow SEMCO on LinkedIn](https://www.linkedin.com/company/semco-groups "Follow SEMCO on LinkedIn")[Follow SEMCO on X](https://x.com/SEMCO_GROUPS_25 "Follow SEMCO on X")[Follow SEMCO on Instagram](https://www.instagram.com/semcorp_process_2025/ "Follow SEMCO on Instagram")[Follow SEMCO on Facebook](https://www.facebook.com/profile.php?id=61592883711452 "Follow SEMCO on Facebook")[Follow SEMCO on YouTube](https://www.youtube.com/@SEMCORP-o3b "Follow SEMCO on YouTube")

## Related SEMCO Equipment & Solutions

[Distillation ColumnsView specifications and request a quote](https://semcogroups.com/process/equipment/distillation-column)

## Free tools for this topic

[Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time) [Distillation column stages (McCabe-Thiele)Minimum reflux, minimum stages and theoretical stages with a live McCabe-Thiele diagram.](https://semcogroups.com/tools/distillation-column-calculator)

## Related Engineering Articles

- [Rotary Vane vs. Twin Lobe Roots Vacuum Booster Packages: Engineering Buyer Comparison Guide](https://semcogroups.com/blog/rotary-vane-vs-twin-lobe-roots-vacuum-booster)
- [Integrated Vacuum Packages for Reactors and Distillation: Buyer's Guide](https://semcogroups.com/blog/integrated-vacuum-package-skid-reactors-distillation)
- [Dry Screw Vacuum Pump vs. Liquid Ring Vacuum Pump Comparison Guide](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison)
- [Dry Screw Vacuum Pumps for Solvent Recovery: Sizing and Protection](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing)
- [Sizing Liquid Ring Vacuum Pumps for Wet Process Gases](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases)

[Original page](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add)
