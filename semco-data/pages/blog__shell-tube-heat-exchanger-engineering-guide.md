[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Shell and Tube Heat Exchanger Design: Steps and Worked Example

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Design a shell and tube heat exchanger by finding the duty, the corrected temperature difference and a realistic U value, then the area and tube count, and finally by checking velocity and pressure drop. Cooling 20 m³/h of a water-like liquid from 80 to 45 °C needs about 48 m², or roughly 200 tubes of 19 mm by 4 m.

SEMCO designs and builds this

[Shell & Tube Heat Exchangers manufacturer in Pune, India](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)

Specifications, sizes we build, and a budget quote for your duty.

[View Shell & Tube Heat Exchangers](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)

Heat exchanger, condenser and reboiler questionnaire

15 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/heat-exchanger).

Download Excel

## Heat exchanger, condenser and reboiler questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

01. [Step 1: Find the duty](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-1-find-the-duty)
02. [Step 2: Decide which side each fluid takes](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-2-decide-which-side-each-fluid-takes)
03. [Step 3: Find the real temperature difference](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-3-find-the-real-temperature-difference)
04. [Step 4: Choose a realistic U value](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-4-choose-a-realistic-u-value)
05. [Step 5: Find the area and tube count](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-5-find-the-area-and-tube-count)
06. [Step 6: Check the velocity](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-6-check-the-velocity)
07. [Step 7: Check pressure drop on both sides](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-7-check-pressure-drop-on-both-sides)
08. [Step 8: Choose the type and layout](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#step-8-choose-the-type-and-layout)
09. [Which materials?](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#which-materials)
10. [What to send for a quotation](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#what-to-send-for-a-quotation)
11. [Bottom line](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#bottom-line)
12. [Frequently asked questions](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide#faq)

> **Quick answer.** Duty, temperature difference, U value, area, tubes, velocity, pressure drop, type. The first four take five minutes. The last four decide whether the exchanger still works after a year.

Our example: cool **20 m³/h of a water-like process liquid from 80 °C to 45 °C** with cooling water at 32 °C, returning at 40 °C.

## Step 1: Find the duty

_Q_ =_m__c_ _p_Δ _T_ =20,000×4.0×353600≈780kW

Cooling water needed at an 8 °C rise: 780 ÷ (4.18 × 8) × 3.6 = **84 m³/h**.

Use the summer water temperature. A design at 28 °C water looks cheap in the offer and fails in May.

## Step 2: Decide which side each fluid takes

| Put it in the tubes if it is | Put it in the shell if it is |
| --- | --- |
| Dirty or scaling | Condensing vapour |
| Corrosive | Thick or slow-flowing |
| At higher pressure | Limited in pressure drop |
| Cooling water, in most cases | Clean |

Here the cooling water goes in the tubes, so that it can be brushed clean.

## Step 3: Find the real temperature difference

The two ends differ by 40 °C (80 − 40) and 13 °C (45 − 32):

Δ_T_ _l_ _m_=40−13ln(40/13)=24.0°C

With two or more tube passes the flows are not fully opposite, so multiply by a correction factor F. Here **F = 0.91**, giving 21.8 °C. If F falls below about 0.8, use two shells in series or a single pass.

## Step 4: Choose a realistic U value

| Duty | Overall U with fouling, W/m²·K |
| --- | --- |
| Water to water | 800–1,200 |
| Water to light organic liquid | 400–700 |
| Water to thick oil | 100–300 |
| Steam to water | 1,500–2,500 |
| Solvent vapour condensing on water | 450–1,000 |
| Gas to water, low pressure | 20–100 |

We use **850**. The U value is the least certain number in the whole design, so ask any supplier what they assumed and how much fouling it includes. The [U value calculator](https://semcogroups.com/tools/heat-exchanger-u-value-calculator) builds it up from both sides.

## Step 5: Find the area and tube count

_A_ =_Q__U_ × _F_ ×Δ_T_ _l_ _m_=778,000850×0.91×24.0≈42m2

Add 15% margin: **48 m²**. With tubes of 19.05 mm outside diameter and 4 m length, each tube gives 0.24 m², so we need about **200 tubes**.

> **More margin is not safer.** An oversized exchanger runs at low velocity and fouls faster, until it is no better than a smaller one. Stay at 10–20%, unless you have a reason you can state.

Shell & tube heat exchangers for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Shell%20and%20Tube%20Heat%20Exchanger%20Design%3A%20Steps%20and%20Worked%20Examp) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Shell%20and%20Tube%20Heat%20Exchanger%20Design%3A%20Steps%20and%20Worked%20Example.)

## Step 6: Check the velocity

This step catches most bad designs. With 1.65 mm wall tubes and 84 m³/h of water:

| Tube passes | Water velocity | Verdict |
| --- | --- | --- |
| 1 | 0.6 m/s | Too slow; silt settles |
| **2** | **1.2 m/s** | **Good** |
| 4 | 2.4 m/s | Better heat transfer, but about seven to eight times the pressure drop |

Two passes it is. If none of the options fell in the range, we would change the tube length and count and repeat.

## Step 7: Check pressure drop on both sides

Typical limits are 0.3–0.7 bar for liquids and a few millibar for vapour under vacuum. On the shell side, baffles set the drop: closer baffles raise heat transfer and pressure drop together. A spacing of 0.3–0.5 of the shell diameter is a common start. Read [how to calculate pressure drop](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers).

## Step 8: Choose the type and layout

| Type | Allows expansion | Shell side cleaning | Cost |
| --- | --- | --- | --- |
| Fixed tubesheet (BEM) | No, unless a bellows is fitted | Chemical only | Lowest |
| U-tube (BEU) | Yes | Bundle comes out | Low to medium |
| Floating head (AES, BES) | Yes | Bundle comes out, tubes brushed | Highest |

Then settle the details:

- **Tube pattern:** triangular packs in more tubes; square leaves lanes for brushing the outside.
- **Tube joint:** expanded for ordinary duty; expanded and welded where a leak is dangerous.
- **Impingement plate:** needed where vapour or fast liquid enters the shell.
- **Vents and drains:** at every high and low point on both sides.
- **Space:** leave a full tube length clear at one end for pulling or brushing.

## Which materials?

| Water or product | Tubes |
| --- | --- |
| Treated cooling water, clean product | SS 304 or carbon steel |
| Chloride up to a few hundred mg/L, warm | SS 316L |
| High chloride, or hot tube walls | Duplex or titanium |
| Hydrochloric acid | Graphite or special alloy |

The hottest wetted surface sets the limit, not the average water temperature.

## What to send for a quotation

- Flow, inlet and outlet temperature for both sides
- Composition, density, viscosity and specific heat, or the fluid name
- Operating and design pressure
- Pressure drop allowed
- Chloride, hardness and dirt content of the water
- Space for the unit and for pulling the bundle
- Material preference and TEMA class

## Bottom line

Get the summer temperatures right, be honest about the U value and never skip the velocity check. Run your own case in the [heat exchanger calculator](https://semcogroups.com/tools/heat-exchanger-calculator). If an existing unit is underperforming, start with [diagnosing poor heat transfer](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers). For supply, see our [shell and tube heat exchanger page](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger). Send us both streams, and we will size it.

## Frequently asked questions

How do I calculate the area of a shell and tube heat exchanger?

Area equals duty divided by overall heat transfer coefficient, corrected mean temperature difference and correction factor. Use a U value that includes fouling, and add 10–20% margin. Then check that the tube velocity and pressure drop are acceptable.

Which fluid should go in the tubes?

Usually the dirtier, more corrosive or higher-pressure fluid, because tubes are easier to clean and cheaper to make in special alloys. Cooling water normally goes in the tubes. Condensing vapour and thick liquids often go in the shell.

What tube velocity is good for cooling water?

About 1–2.5 m/s in stainless or carbon steel tubes. Below about 1 m/s, silt and biological growth settle and scale forms faster. Very high velocity wastes pumping power and can erode soft tube metals.

Fixed tubesheet, U-tube or floating head?

Fixed tubesheet is the cheapest and suits a clean shell side and small temperature differences. U-tube allows expansion but the bends are hard to clean. Floating head allows expansion and full cleaning, at the highest cost.

Who makes shell and tube heat exchangers in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and fabricates shell and tube exchangers, condensers and reboilers to TEMA and ASME Section VIII in its own factories in the Pune and Solapur districts.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Shell and Tube Heat ExchangerHeat Exchanger DesignLMTDTEMAFouling Factor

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

[Shell & Tube Heat ExchangersView specifications and request a quote](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)

## Free tools for this topic

[Heat exchanger LMTD and area calculatorHeat duty, missing outlet temperature, LMTD, F-correction and the heat transfer area you need.](https://semcogroups.com/tools/heat-exchanger-calculator) [Heat exchanger overall U and design comparisonTube and shell film coefficients, wall and fouling resistances, clean and design U, area margin and pressure drop, for up to four shell and tube designs side by side.](https://semcogroups.com/tools/heat-exchanger-u-value-calculator)

## Related Engineering Articles

- [Why Is My Heat Exchanger Not Cooling? Causes, Tests and Fixes](https://semcogroups.com/blog/diagnosing-poor-heat-transfer-shell-tube-exchangers)
- [Shell & Tube vs. Spiral Heat Exchanger: Comprehensive Selection & Maintenance Matrix](https://semcogroups.com/blog/shell-tube-vs-spiral-heat-exchanger-selection)
- [Distillation Column Design Steps with a Worked Example](https://semcogroups.com/blog/distillation-column-engineering-guide)
- [Pressure Vessel Design to ASME Section VIII: Steps and Example](https://semcogroups.com/blog/pressure-vessel-engineering-guide)

[Original page](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide)
