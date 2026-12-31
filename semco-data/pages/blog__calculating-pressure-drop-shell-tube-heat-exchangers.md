[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Calculating Pressure Drop in Shell and Tube Heat Exchangers

15 June 202610 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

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

1. [Fundamentals of Pressure Drop in Heat Exchangers](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#fundamentals-of-pressure-drop-in-heat-exchangers)
2. [Tube-Side Pressure Drop Calculation](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#tube-side-pressure-drop-calculation)
3. [Shell-Side Pressure Drop Calculation](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#shell-side-pressure-drop-calculation)
4. [Real-World Industrial Scenarios & Troubleshooting](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#real-world-industrial-scenarios-troubleshooting)
5. [Engineering Strategies for Optimizing Pressure Drop](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#engineering-strategies-for-optimizing-pressure-drop)
6. [Conclusion](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#conclusion)
7. [Frequently asked questions](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers#faq)

[Shell and Tube Heat Exchangers](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger) (STHE) remain the workhorse of industrial heat transfer, finding extensive applications across chemical processing, petroleum refining, power generation, and ZLD (Zero Liquid Discharge) systems. While thermal design ensures the requisite heat transfer area (HTA) is met, hydraulic design—specifically the calculation and optimization of pressure drop (Δ _P_)—is equally critical.

Pressure drop dictates the pumping power required to move fluids through the exchanger. An excessively high pressure drop inflates operational expenditures (OPEX) due to increased energy consumption and may necessitate larger, more expensive pumps (CAPEX). Conversely, an artificially low pressure drop often results in low fluid velocities, which severely impairs the overall heat transfer coefficient (_U_) and exacerbates fouling, leading to an oversized unit with a bloated CAPEX. Achieving the optimal balance is the hallmark of a seasoned process designer or EPC consultant.

This guide provides an in-depth, rigorous examination of the methodologies used to calculate both tube-side and shell-side pressure drops in STHEs, evaluating industry-standard approaches like the Bell-Delaware method, and presenting real-world optimization strategies.

* * *

## 1\. Fundamentals of Pressure Drop in Heat Exchangers

The total pressure drop across any circuit in a heat exchanger comprises several distinct components:

1. **Frictional Pressure Drop:** The resistance offered by the fluid's viscosity and the pipe/tube wall roughness as it flows through straight sections.
2. **Momentum Pressure Drop (Acceleration/Deceleration):** Changes in fluid density (due to temperature changes, phase changes, or flashing) cause acceleration or deceleration of the fluid, resulting in a reversible pressure change.
3. **Local (Minor) Losses:** Pressure drops induced by sudden expansions, contractions, flow reversals, and directional changes, primarily occurring at nozzles, headers, and tube return passes.
4. **Static Head (Elevation Change):** The hydrostatic pressure difference due to elevation changes between the inlet and outlet nozzles. In single-phase liquids, this is often negligible if the inlet and outlet are at similar elevations, but it becomes critical in two-phase flows, vertical thermosyphon [reboilers](https://semcogroups.com/process/equipment/reboiler), and [falling film evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator).

Total Pressure Drop (Δ_P_ _t_ _o_ _t_ _a_ _l_) is expressed as:
Δ_P_ _t_ _o_ _t_ _a_ _l_=Δ_P_ _f_ _r_ _i_ _c_ _t_ _i_ _o_ _n_+Δ_P_ _m_ _o_ _m_ _e_ _n_ _t_ _u_ _m_+Δ_P_ _l_ _o_ _c_ _a_ _l_+Δ_P_ _e_ _l_ _e_ _v_ _a_ _t_ _i_ _o_ _n_

* * *

## 2\. Tube-Side Pressure Drop Calculation

The tube-side geometry is relatively straightforward, consisting of cylindrical channels. The calculation is deterministic and highly accurate compared to shell-side calculations. The total tube-side pressure drop (Δ_P_ _t_) is the sum of straight tube friction, return losses between passes, and nozzle losses.

### 2.1 Straight Tube Frictional Pressure Drop

The frictional pressure drop in the straight tubes (Δ_P_ _t_, _f_) is calculated using the Darcy-Weisbach equation:

Δ_P_ _t_, _f_=_f_ _D_·(_L_·_N_ _p__d_ _i_)·(ρ·_v_ 2_t_2)

Where:

- _f_ _D_ = Darcy friction factor (dimensionless)
- _L_ = Effective tube length per pass (m)
- _N_ _p_ = Number of tube passes
- _d_ _i_ = Tube inside diameter (m)
- ρ = Fluid density (_k_ _g_/_m_ 3)
- _v_ _t_ = Fluid velocity inside the tubes (_m_/ _s_)

**Determining the Friction Factor (_f_ _D_):**
The friction factor depends on the flow regime, defined by the Reynolds number (_R_ _e_ =ρ_v_ _t__d_ _i_/μ).

- **Laminar Flow (_R_ _e_ <2300):** _f_ _D_=64/ _R_ _e_
- **Turbulent Flow (_R_ _e_ >4000):** The Colebrook-White equation or the explicit Haaland equation is used. For smooth tubes typical of STHEs, the Blasius equation provides a reasonable approximation for _R_ _e_ <105:
_f_ _D_=0.316_R_ _e_ 0.25

_Note: The Darcy friction factor is four times the Fanning friction factor (_f_ _D_=4_f_ _f_). Ensure consistency when using different empirical correlations or software like HTRI._

### 2.2 Return Losses (Pass Partition Changes)

In multi-pass heat exchangers (e.g., 2, 4, 6 passes), the fluid undergoes a 180-degree flow reversal in the channel head at each pass partition. This sudden expansion, flow turning, and sudden contraction causes significant turbulence and pressure loss.

The return pressure loss (Δ_P_ _t_, _r_) is typically modeled as:
Δ_P_ _t_, _r_=_K_ _r_·(_N_ _p_−1)·(ρ·_v_ 2_t_2)

Where _K_ _r_ is the return loss coefficient. For typical TEMA channel heads, _K_ _r_ ranges from 1.5 to 2.5 per return, depending on the header geometry. A conservative empirical approach used in many B2B process designs assumes 4 velocity heads per pass.

### 2.3 Tube-Side Nozzle Losses

Pressure is lost as fluid accelerates from the inlet nozzle into the channel head, distributes among the tubes, and then exits via the outlet nozzle.

Δ_P_ _t_, _n_=1.5·(ρ·_v_ 2_n_2)

Where _v_ _n_ is the nozzle velocity. The coefficient 1.5 accounts for the sudden expansion at the inlet (loss coefficient ≈1.0) and sudden contraction at the outlet (loss coefficient ≈0.5).

### 2.4 Total Tube-Side Pressure Drop

Combining the components:
Δ_P_ _t_, _t_ _o_ _t_ _a_ _l_=Δ_P_ _t_, _f_+Δ_P_ _t_, _r_+Δ_P_ _t_, _n_

_Correction for Non-Isothermal Flow:_ When heating or cooling viscous liquids (e.g., heavy oils, [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator) feed preheaters), the viscosity at the tube wall (μ_w_) differs significantly from the bulk viscosity (μ_b_). The frictional component must be corrected using the Sieder-Tate viscosity correction factor: (μ_b_/μ_w_)−0.14.

* * *

Shell & tube heat exchangers for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Calculating%20Pressure%20Drop%20in%20Shell%20and%20Tube%20Heat%20Exchangers) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Calculating%20Pressure%20Drop%20in%20Shell%20and%20Tube%20Heat%20Exchangers.)

## 3\. Shell-Side Pressure Drop Calculation

The shell-side flow path is highly complex due to the presence of baffles, tube bundles, tie rods, and sealing strips. The fluid does not follow a pure cross-flow path; rather, it divides into multiple streams (leakage and bypass).

Two primary methods dominate shell-side calculations: the simplified Kern Method and the rigorous Bell-Delaware Method. For serious EPC and B2B process engineering, the **Bell-Delaware Method** is the gold standard.

### 3.1 The Kern Method (Preliminary Design)

The Kern method treats the shell-side flow as a combination of cross-flow over the tube bundle and flow through the baffle window. While useful for initial CAPEX estimates and basic MEE/ATFD conceptualization, it assumes ideal flow and lacks mechanisms to account for bypass and leakage streams. It frequently overpredicts pressure drop and underpredicts heat transfer for well-designed exchangers, making it unsuitable for final detailed engineering.

### 3.2 The Rigorous Bell-Delaware Method

The Bell-Delaware method recognizes that only a fraction of the total shell-side fluid partakes in true cross-flow heat transfer. It categorizes the flow into five distinct streams:

- **Stream A (Tube-to-Baffle Leakage):** Fluid leaking through the clearance between the tubes and the baffle holes.
- **Stream B (Cross-Flow):** The main heat transfer stream flowing directly across the tube bundle.
- **Stream C (Bundle-to-Shell Bypass):** Fluid bypassing the bundle by flowing through the annular gap between the outermost tubes and the shell wall.
- **Stream E (Baffle-to-Shell Leakage):** Fluid leaking through the clearance between the baffle outer diameter and the shell inner diameter.
- **Stream F (Tube Pass Partition Bypass):** Fluid flowing through the lanes created by tube pass partitions (if oriented in the direction of cross-flow).

#### Bell-Delaware Calculation Framework

The method breaks the total shell-side pressure drop (Δ_P_ _s_) into three geometric zones:

1. **Cross-flow zones (Δ_P_ _c_):** Flow between the baffle tips.
2. **Window zones (Δ_P_ _w_):** Flow through the baffle cut area.
3. **End zones (Δ_P_ _e_):** Flow in the inlet and outlet baffle spaces.

**Step 1: Ideal Cross-Flow Pressure Drop (Δ_P_ _c_, _i_ _d_ _e_ _a_ _l_)**
Calculated assuming pure cross-flow across an ideal tube bank without leakage or bypass.
Δ_P_ _c_, _i_ _d_ _e_ _a_ _l_=_f_ _i_·_G_ 2_c_·_N_ _c_ρ·_g_ _c_·(μ_b_μ_w_)−0.14
Where _f_ _i_ is the ideal friction factor, _G_ _c_ is the cross-flow mass velocity, and _N_ _c_ is the number of tube rows crossed.

**Step 2: Ideal Window Pressure Drop (Δ_P_ _w_, _i_ _d_ _e_ _a_ _l_)**
Calculated based on the velocity of fluid turning through the window.

**Step 3: Applying Correction Factors**
The core of the Bell-Delaware method is modifying the ideal values using empirical correction factors (_R_ factors) that account for the non-ideal streams (A, C, E, F).

- **_R_ _l_ (Leakage Correction Factor):** Accounts for streams A and E. These streams do not cross the tube bundle, reducing the effective velocity and thus significantly lowering the actual pressure drop compared to the ideal case. _R_ _l_ typically ranges from 0.4 to 0.8.
- **_R_ _b_ (Bypass Correction Factor):** Accounts for stream C. Fluid bypassing the bundle offers lower resistance. The use of sealing strips can mitigate this, pushing _R_ _b_ closer to 1.0. Typical values are 0.5 to 0.8.
- **_R_ _s_ (End Zone Correction Factor):** Accounts for the varying baffle spacing at the inlet and outlet nozzles, which alters the number of tube rows crossed and the velocity.

**Total Shell-Side Pressure Drop:** Δ_P_ _s_=\[(_N_ _b_−1)·Δ_P_ _c_, _i_ _d_ _e_ _a_ _l_·_R_ _b_·_R_ _l_+_N_ _b_·Δ_P_ _w_, _i_ _d_ _e_ _a_ _l_·_R_ _l_+2·Δ_P_ _c_, _i_ _d_ _e_ _a_ _l_·_R_ _b_·_R_ _s_·_R_ _l_\]+Δ_P_ _n_ _o_ _z_ _z_ _l_ _e_ _s_ _(Where _N_ _b_ is the number of baffles)._

This nuanced approach allows designers to see exactly how mechanical tolerances (e.g., TEMA standard clearances) impact hydraulic performance. For instance, increasing the baffle-to-shell clearance drastically reduces Δ_P_ _s_ (via a lower _R_ _l_) but severely penalizes the shell-side heat transfer coefficient.

* * *

## 4\. Real-World Industrial Scenarios & Troubleshooting

Theoretical calculations provide a baseline, but operational reality often diverges. EPC consultants and plant engineers must anticipate dynamic conditions.

### 4.1 The Impact of Fouling on Pressure Drop

Fouling is the bane of heat exchanger efficiency. While its impact on the thermal resistance (fouling factor, _R_ _f_) is widely understood, its hydraulic impact is frequently underestimated.

- **Tube-Side Fouling:** A biological or crystalline scale layer on the inner tube wall reduces the effective inside diameter (_d_ _i_, _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_=_d_ _i_−2·_t_ _s_ _c_ _a_ _l_ _e_). Since frictional pressure drop is inversely proportional to _d_ 5_i_ (for turbulent flow when considering flow rate constant), even a 1 mm scale layer on a 19.05 mm (3/4") OD tube can result in a 30-50% increase in tube-side pressure drop.
- **Shell-Side Fouling:** Fouling primarily clogs the tight clearances (Stream A and E). When baffle-to-shell and tube-to-baffle clearances plug with debris, the leakage streams are choked off. The fluid is forced into the pure cross-flow path (Stream B). While this temporarily spikes the heat transfer coefficient, it causes an exponential increase in shell-side pressure drop, often leading to baffle deformation or tube vibration failures.

### 4.2 Two-Phase Flow Considerations (Condensers and Reboilers)

In equipment like [MVR evaporators](https://semcogroups.com/process/equipment/mvr-evaporator) or distillation reboilers, the pressure drop calculation is vastly more complex due to changing vapor quality along the path.

- **Momentum Loss:** In vaporizers, the rapid expansion of fluid from liquid to vapor causes a massive acceleration. The momentum pressure drop can account for up to 30-40% of the total Δ _P_ and cannot be ignored.
- **Flow Regimes:** Depending on the vapor fraction, the flow can be bubbly, slug, annular, or mist. Each regime requires specific multiphase friction multipliers (e.g., Lockhart-Martinelli parameter or Friedel correlation). High pressure drop in a condenser reduces the effective saturation temperature (and thus the LMTD), severely derating the exchanger's capacity.

* * *

## 5\. Engineering Strategies for Optimizing Pressure Drop

When sizing an exchanger for an EPC bid or optimizing an existing process, managing pressure drop is an iterative exercise. If a calculated Δ _P_ exceeds the allowable limit, consider the following mechanical adjustments:

### 5.1 Tube-Side Optimization

- **Reduce Tube Passes:** Decreasing passes from 4 to 2 halves the path length and cuts the velocity in half. Since Δ _P_ ∝_v_ 2· _L_, reducing passes yields an eightfold reduction in straight-tube friction, plus eliminates two return losses. (Trade-off: Lower velocity reduces tube-side _U_).
- **Increase Tube Diameter:** Moving from 3/4" to 1" tubes significantly reduces Δ _P_. (Trade-off: Decreases heat transfer surface area per unit shell volume, increasing unit size).
- **Increase Number of Tubes:** Using a larger shell diameter to accommodate more tubes reduces velocity.

### 5.2 Shell-Side Optimization

- **Increase Baffle Spacing:** Expanding the pitch between baffles reduces the cross-flow velocity and the number of window turns. (Trade-off: Lower cross-flow velocity reduces shell-side _U_; increases risk of flow-induced acoustic or mechanical tube vibration).
- **Adjust Baffle Cut:** Standard baffle cuts are 20-25% of the shell diameter. Increasing the cut to 30-35% drastically reduces window pressure drop (Δ_P_ _w_). (Trade-off: May lead to dead zones in the bundle, promoting fouling and localized corrosion).
- **Change Baffle Type:** If standard single-segmental baffles yield excessive Δ _P_, switch to **Double-Segmental baffles**. This splits the flow into two parallel streams, reducing velocity by half and cutting pressure drop to roughly 30% of a comparable single-segmental design, with only a minor penalty to heat transfer. For highly stringent Δ _P_ limits (e.g., gas coolers), consider **NTIW (No-Tubes-In-Window)** or **Helical baffles**.
- **Modify TEMA Type:** Changing from a TEMA E shell (single pass) to a TEMA J shell (divided flow) or TEMA X shell (pure crossflow) can drastically lower Δ _P_.

## Conclusion

Calculating and optimizing pressure drop in Shell and Tube Heat Exchangers is a foundational skill in process engineering. It is not merely an academic exercise but a critical determinant of a plant's hydraulic integrity, operational stability, and lifecycle cost.

While rudimentary methods like Kern are suitable for academic estimations, the rigorous evaluation of leakage and bypass streams via the Bell-Delaware method—coupled with an understanding of mechanical clearances, fouling trajectories, and two-phase dynamics—is imperative for the successful design and deployment of industrial process equipment. By mastering these hydraulic principles, plant engineers and EPC consultants can specify heat transfer equipment that seamlessly balances thermal efficiency with thermodynamic practicality.

## Frequently asked questions

Who manufactures shell & tube heat exchangers in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds shell & tube heat exchangers, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:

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
- [Air-Cooled Condensers (ACC) vs. Water-Cooled Shell & Tube Condensers: Comprehensive Engineering & Lifecycle Buyer Guide](https://semcogroups.com/blog/air-cooled-condenser-vs-water-cooled-shell-tube)
- [Shell and Tube Heat Exchanger Design: Steps and Worked Example](https://semcogroups.com/blog/shell-tube-heat-exchanger-engineering-guide)
- [Air-Cooled Condensers (ACC): A Deep Engineering Guide to Dry Cooling Systems](https://semcogroups.com/blog/air-cooled-condenser-engineering-guide)

[Original page](https://semcogroups.com/blog/calculating-pressure-drop-shell-tube-heat-exchangers)
