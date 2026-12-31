[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Distillation Column Design Steps with a Worked Example

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Design a distillation column in this order: get the vapour-liquid data, choose the pressure, find minimum reflux and stages, pick a reflux of about 1.2–1.5 times the minimum, turn stages into height, and set the diameter from vapour flow. For 1,000 kg/h of a 50:50 toluene and p-xylene mix at 99% purity, that gives about 25 stages and a 500 mm column.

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

01. [Step 1: Get the right data](https://semcogroups.com/blog/distillation-column-engineering-guide#step-1-get-the-right-data)
02. [Step 2: Choose the pressure](https://semcogroups.com/blog/distillation-column-engineering-guide#step-2-choose-the-pressure)
03. [Step 3: Find the minimum stages and reflux](https://semcogroups.com/blog/distillation-column-engineering-guide#step-3-find-the-minimum-stages-and-reflux)
04. [Step 4: Choose the working reflux](https://semcogroups.com/blog/distillation-column-engineering-guide#step-4-choose-the-working-reflux)
05. [Step 5: Turn stages into height](https://semcogroups.com/blog/distillation-column-engineering-guide#step-5-turn-stages-into-height)
06. [Step 6: Set the diameter](https://semcogroups.com/blog/distillation-column-engineering-guide#step-6-set-the-diameter)
07. [Step 7: Size the reboiler, condenser and controls](https://semcogroups.com/blog/distillation-column-engineering-guide#step-7-size-the-reboiler-condenser-and-controls)
08. [What usually goes wrong](https://semcogroups.com/blog/distillation-column-engineering-guide#what-usually-goes-wrong)
09. [What to send for a design](https://semcogroups.com/blog/distillation-column-engineering-guide#what-to-send-for-a-design)
10. [Bottom line](https://semcogroups.com/blog/distillation-column-engineering-guide#bottom-line)
11. [Frequently asked questions](https://semcogroups.com/blog/distillation-column-engineering-guide#faq)

> **Quick answer.** Data, pressure, reflux, stages, height, diameter, utilities, in that order. The first step decides whether the rest is right. A column designed on poor vapour-liquid data will not reach purity, whatever its internals.

This guide follows one example from start to finish: **1,000 kg/h of toluene and p-xylene, 50:50 by weight, split into 99 mol% products** at atmospheric pressure. The mixture is close to ideal, so you can check each figure by hand.

## Step 1: Get the right data

You need the feed rate and composition, the purity and recovery required, and the vapour-liquid equilibrium (VLE).

- **Near-ideal mixtures**, such as toluene and xylene, can use vapour pressures alone.
- **Water with alcohols, ketones, acids or amines** is not ideal. Use an activity model (NRTL or UNIQUAC) with measured data, and check for an **azeotrope**, a mixture that boils without separating.
- **Trace components** matter. Ask what happens to every impurity above about 0.1%. Mid-boilers have nowhere to go and build up inside the column.

For our example the relative volatility is about 2.24 at the top and 2.07 at the bottom, so an average of **2.15**. As a guide: above 2 is easy, 1.2–1.5 needs many stages, and below about 1.1 ordinary distillation is rarely sensible.

## Step 2: Choose the pressure

Start at atmospheric pressure and move only for a reason.

| Go to vacuum if | Go to pressure if |
| --- | --- |
| The bottom temperature damages the product | The overhead will not condense with cooling water |
| Steam pressure is too low for the reboiler | The vapour would need a very large column |
| Lower pressure improves the separation |  |

Check the top first. If the vapour condenses below about 45 °C, summer cooling water in India will not hold it.

## Step 3: Find the minimum stages and reflux

Convert the feed to moles: 5.43 kmol/h of toluene and 4.71 kmol/h of xylene, so the feed is 53.5 mol% toluene.

**Minimum stages** at total reflux, from the Fenske equation:

_N_ _m_ _i_ _n_=ln\[_x_ _D_1−_x_ _D_·1−_x_ _B__x_ _B_\]lnα=ln(99×99)ln2.15≈12

**Minimum reflux** for a boiling liquid feed:

_R_ _m_ _i_ _n_=1α−1\[_x_ _D__z_ _F_−α(1−_x_ _D_)1−_z_ _F_\]≈1.57

## Step 4: Choose the working reflux

This is where cost is decided. The Gilliland correlation links reflux and stages:

| Reflux ÷ minimum | Reflux ratio | Theoretical stages | Reboiler duty |
| --- | --- | --- | --- |
| 1.1 | 1.72 | 31 | 146 kW |
| 1.2 | 1.88 | 27–28 | 154 kW |
| **1.3** | **2.03** | **25** | **163 kW** |
| 1.5 | 2.35 | 22 | 179 kW |
| 2.0 | 3.13 | 18 | 221 kW |

Going from 1.3 to 2.0 times the minimum saves seven stages but adds 36% to the steam bill for the life of the plant. Going from 1.3 to 1.1 saves 10% of the steam but needs six more stages. **We take 1.3 here.** You can draw the stages in the [distillation column calculator](https://semcogroups.com/tools/distillation-column-calculator).

Distillation columns for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Distillation%20Column%20Design%20Steps%20with%20a%20Worked%20Example) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Distillation%20Column%20Design%20Steps%20with%20a%20Worked%20Example.)

## Step 5: Turn stages into height

The reboiler counts as one stage, so the column needs 24.

- **Packing:** with an HETP of 0.45 m, 24 × 0.45 = **10.8 m**. Split it into two or three beds of not more than about 5–6 m, each with its own liquid distributor.
- **Trays:** at 70% efficiency, 24 ÷ 0.7 = 35 trays. At 450 mm spacing that is about 15.5 m.

Add space for the top, the distributors, the feed and the bottom liquid. The packed column ends up near 15–16 m tall. Allow 10–15% extra stages, because feed composition always drifts.

> **Distributors decide packed columns.** Poor liquid distribution can halve the separation of good packing. For small columns, ask for the number of drip points per m², and check that the distributor is level after erection. See [fixing maldistribution](https://semcogroups.com/blog/fixing-channeling-mal-distribution-packed-columns).

## Step 6: Set the diameter

The vapour flow in the column is the distillate times (reflux + 1): 5.43 × 3.03 = **16.5 kmol/h**. Size with the F-factor, which combines velocity and vapour density:

_F_ _s_= _u_ √ρ_v_

Many packings work well at an F-factor of about 1.5–2.0 √Pa at normal pressure. At 1.5:

- Bottom vapour density about 3.2 kg/m³, so velocity = 1.5 ÷ √3.2 = 0.84 m/s
- Volume flow: 16.5 × 106 ÷ 3.2 ÷ 3,600 = 0.15 m³/s
- Diameter: **0.48 m**, so choose a 500 mm shell

Always check both the top and the bottom, and use the larger. Under vacuum the vapour is thinner and the column much wider. Final sizing uses the packing maker's data, with the design at 70–80% of flooding.

## Step 7: Size the reboiler, condenser and controls

- **Reboiler:** 163 kW plus feed heating and losses, or about 290 kg/h of steam
- **Condenser:** about the same duty, needing about 23 m³/h of cooling water at a 6 °C rise
- **Control:** hold the pressure, then a temperature a few stages from the end, where it changes fastest. The top temperature itself hardly moves until the product is already off-spec.

## What usually goes wrong

| Problem | Usual cause |
| --- | --- |
| Purity never reached | Wrong VLE data, an azeotrope, or poor liquid distribution |
| Purity lost at high load | Flooding |
| Purity lost at low load | Weeping trays or dry packing |
| Pressure drop rises over months | Fouling or damaged packing |
| Column unstable on hot afternoons | Condenser short of capacity |

## What to send for a design

- Feed rate, composition and all impurities above 0.1%
- Purity and recovery for each product
- Any limit on temperature, or known foaming or fouling
- Steam pressure and summer cooling water temperature
- Batch or continuous, and hours of operation
- Height limit on site

## Bottom line

Put your effort into the data and the reflux choice; the rest is arithmetic. For batch work, compare [batch and continuous distillation](https://semcogroups.com/blog/batch-distillation-vs-continuous-distillation). For supply, see our [distillation column](https://semcogroups.com/process/equipment/distillation-column) and [solvent recovery plant](https://semcogroups.com/process/technology/solvent-recovery) pages. Send us the feed analysis and the purity you need, and we will work out the column.

## Frequently asked questions

What are the main steps in distillation column design?

Collect vapour-liquid equilibrium data, choose the operating pressure, calculate minimum reflux and minimum stages, select the working reflux, find the real stages or packed height, size the diameter for the largest vapour flow, and then size the reboiler and condenser.

What reflux ratio should I use?

About 1.2 to 1.5 times the minimum reflux ratio for most solvent duties. Lower values need many more stages. Higher values need a wider column and more steam. When steam is expensive, stay near the lower end.

How do I choose between trays and packing?

Packing suits vacuum, small diameters, corrosive and foaming liquids. Trays suit larger columns, dirty liquids and very low or widely varying liquid flow. Below about 600–800 mm diameter, packing is usually the practical choice.

What is HETP?

HETP is the height of packing that does the work of one theoretical stage. It is about 0.3–0.5 m for structured packing and 0.4–0.8 m for random packing in small and medium columns, if the liquid is well distributed.

Who makes distillation columns in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and fabricates packed and tray columns with reboiler, condenser and controls, as single columns or complete solvent recovery plants.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Distillation Column DesignReflux RatioHETPColumn DiameterSolvent Recovery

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

[Distillation column stages (McCabe-Thiele)Minimum reflux, minimum stages and theoretical stages with a live McCabe-Thiele diagram.](https://semcogroups.com/tools/distillation-column-calculator) [Solvent recovery unit sizingMass balance, azeotrope check, reflux and stages, reboiler steam, condenser water, vent chiller and column size for recovering solvent from aqueous waste.](https://semcogroups.com/tools/solvent-recovery-calculator)

## Related Engineering Articles

- [Reflux Condenser Sizing and Layout for Reactors and Columns](https://semcogroups.com/blog/reflux-condenser-sizing-layout-reactors-columns)
- [Shell and Tube Heat Exchanger Design: Steps and Worked Example](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide)
- [Packed Column vs Tray Column Distillation: Selection & Performance Matrix](https://semcogroups.com/blog/packed-column-vs-tray-column-distillation)
- [Pressure Vessel Design to ASME Section VIII: Steps and Example](https://semcogroups.com/blog/pressure-vessel-engineering-guide)

[Original page](https://semcogroups.com/blog/distillation-column-engineering-guide)
