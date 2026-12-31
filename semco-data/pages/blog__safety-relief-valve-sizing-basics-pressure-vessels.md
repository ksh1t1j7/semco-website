[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Safety Relief Valve Sizing Basics for Pressure Vessels and Reactors

Updated 22 December 20269 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

To size a safety relief valve, list every credible overpressure scenario: blocked discharge, external fire, tube rupture, thermal expansion and runaway reaction. Work out the relief load for each and size for the one needing the largest orifice. Use the API 520 gas or liquid equations, or the DIERS Omega method for two-phase flow. Then choose a conventional, balanced bellows or pilot-operated valve to suit the backpressure.

SEMCO designs and builds this

[Chemical Reactors & Vessels manufacturer in Pune, India](https://semcogroups.com/process/equipment/chemical-reactor)

Specifications, sizes we build, and a budget quote for your duty.

[View Chemical Reactors & Vessels](https://semcogroups.com/process/equipment/chemical-reactor)

Agitated reactor questionnaire

17 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/reactor).

Download Excel

## Agitated reactor questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

1. [The Regulatory and Standardization Framework](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#the-regulatory-and-standardization-framework)
2. [Relief Scenario Analysis: Identifying the Worst-Case](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#relief-scenario-analysis-identifying-the-worst-case)
3. [Fundamentals of Gas and Vapor Relief Sizing](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#fundamentals-of-gas-and-vapor-relief-sizing)
4. [Fundamentals of Liquid Relief Sizing](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#fundamentals-of-liquid-relief-sizing)
5. [Navigating Two-Phase Flow and Reactor Runaway](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#navigating-two-phase-flow-and-reactor-runaway)
6. [Valve Selection: Navigating Backpressure Constraints](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#valve-selection-navigating-backpressure-constraints)
7. [Real-World EPC Engineering Considerations](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#real-world-epc-engineering-considerations)
8. [Conclusion](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#conclusion)
9. [Frequently asked questions](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels#faq)

In the complex landscape of chemical processing, petrochemical refining, and pharmaceutical manufacturing, process safety is paramount. At the heart of this safety infrastructure lies the Pressure Relief Valve (PRV) or Pressure Safety Valve (PSV). For plant engineers, process designers, and EPC consultants, mastering the sizing and selection of these critical devices is non-negotiable.

This exhaustive guide, brought to you by SEMCORP Process and Vacuum Systems Pvt Ltd., delves into the technical intricacies of safety relief valve sizing for [pressure vessels](https://semcogroups.com/process/equipment/pressure-vessel) and reactors, anchored in globally recognized standards such as API 520, API 521, and ASME Boiler and Pressure Vessel Code (BPVC) Section VIII.

## 1\. The Regulatory and Standardization Framework

Before delving into the mathematics of sizing, it is crucial to establish the foundational codes that govern pressure relief design:

- **ASME BPVC Section VIII, Division 1 & 2:** Defines the mandatory requirements for the design, fabrication, inspection, testing, and certification of pressure vessels. It specifies maximum allowable accumulated pressure during relief events.
- **API Standard 520 (Parts I & II):** Part I covers the sizing and selection of pressure-relieving devices in refineries, while Part II dictates their installation.
- **API Standard 521:** Provides guidelines on pressure-relieving and depressuring systems, heavily focusing on the analysis of causes of overpressure and the determination of relief loads.
- **DIERS (Design Institute for Emergency Relief Systems):** The definitive methodology for evaluating runaway reactions and two-phase flow phenomena in [chemical reactors](https://semcogroups.com/process/equipment/chemical-reactor).

## 2\. Relief Scenario Analysis: Identifying the Worst-Case

The sizing of a PSV is only as accurate as the relief load calculated for a specific overpressure scenario. A vessel may be subject to multiple simultaneous or independent upset conditions. Engineers must calculate the required relief capacity (_W_ or _Q_) for all credible scenarios and size the valve for the one demanding the largest orifice area.

### 2.1. Blocked Discharge

This occurs when the outlet of a vessel (e.g., via a pump, compressor, or control valve) is inadvertently blocked while the inflow continues. The required relief rate is typically equal to the maximum capacity of the upstream feed source at the relieving pressure.

### 2.2. External Fire Case (API 521)

When a vessel is exposed to pool fire, the heat input vaporizes the liquid inventory or expands the contained gas. For liquid-containing vessels, the heat input (_Q_ _F_) is calculated based on the wetted surface area.
The standard API 521 formula for heat absorption in a pool fire without prompt firefighting is:
_Q_ _F_=43,200× _F_ ×_A_ 0.82_w_
Where:

- _Q_ _F_ = Total heat absorption (BTU/hr)
- _F_ = Environmental factor (1.0 for bare vessels, <1 for insulated)
- _A_ _w_ = Total wetted surface area (_f_ _t_ 2)

The relieving rate (_W_) is then _W_ =_Q_ _F_/Δ_H_ _v_ _a_ _p_, where Δ_H_ _v_ _a_ _p_ is the latent heat of vaporization of the fluid at relieving conditions.

### 2.3. Tube Rupture in Heat Exchangers

In shell-and-tube heat exchangers, the rupture of a high-pressure tube subjects the lower-pressure shell side to sudden overpressure. The relief rate is dictated by the flow through the ruptured tube, modeled as two orifices (both ends of the severed tube).

### 2.4. Thermal Expansion

Blocked-in liquid lines or liquid-full vessels subject to solar radiation or ambient heating will experience severe overpressure due to liquid thermal expansion. While the required relief volume is small, the pressure spike is immediate. A thermal relief valve (TRV) is sized based on the volumetric expansion rate.

### 2.5. Runaway Reactions

Particularly critical for batch and semi-batch reactors, an uncontrolled exothermic reaction can generate vapor at a catastrophic rate. This often transitions into two-phase (gas-liquid) flow, requiring complex DIERS methodology for accurate sizing.

* * *

## 3\. Fundamentals of Gas and Vapor Relief Sizing

When the relief fluid is in a vapor or gas state, the sizing is governed by API 520 Part I. The first step is to determine whether the flow across the PSV orifice is **critical (sonic)** or **sub-critical (sub-sonic)**.

Critical flow occurs when the pressure downstream of the valve (backpressure) is less than the critical flow pressure (_P_ _c_ _f_).

The critical pressure ratio is determined by the specific heat ratio (_k_ =_C_ _p_/_C_ _v_):
_P_ _c_ _f_=_P_ 1(2_k_ +1)_k__k_ −1

Where _P_ 1 is the upstream relieving pressure (Set Pressure + Overpressure + Atmospheric Pressure, usually in psia).

### 3.1. Critical Flow Sizing Equation

If the absolute backpressure (_P_ 2) is less than or equal to _P_ _c_ _f_, the flow is critical. The required effective discharge area (_A_) is calculated as:

_A_ =_W__C_·_K_ _d_·_P_ 1·_K_ _b_·_K_ _c_√_T_· _Z__M_

Where:

- **_A_** = Required effective discharge area (_i_ _n_ 2)
- **_W_** = Required mass flow rate (_l_ _b_/ _h_ _r_)
- **_C_** = Coefficient determined from the ratio of specific heats (_k_) of the gas. _C_ =520√_k_(2_k_ +1)_k_ +1_k_ −1
- **_K_ _d_** = Effective coefficient of discharge (typically 0.975 for gas/vapor)
- **_P_ 1** = Upstream relieving pressure (_p_ _s_ _i_ _a_)
- **_K_ _b_** = Capacity correction factor due to backpressure (1.0 for conventional valves discharging to atmosphere; for balanced bellows, derived from manufacturer curves)
- **_K_ _c_** = Combination correction factor (1.0 for PSV alone, 0.9 if a rupture disk is installed upstream)
- **_T_** = Relieving temperature (° _R_)
- **_Z_** = Compressibility factor evaluated at relieving conditions
- **_M_** = Molecular weight of the gas/vapor

### 3.2. Sub-Critical Flow Sizing Equation

If _P_ 2>_P_ _c_ _f_, the flow is restricted by the backpressure, and the equation modifies to account for the pressure differential:

_A_ =_W_735·_F_ 2·_K_ _d_·_K_ _c_√_Z_· _T__M_·_P_ 1(_P_ 1−_P_ 2)

Here, _F_ 2 is the coefficient of sub-critical flow, heavily dependent on the ratio of backpressure to relieving pressure.

* * *

Chemical reactors & vessels for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Safety%20Relief%20Valve%20Sizing%20Basics%20for%20Pressure%20Vessels%20and%20R) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Safety%20Relief%20Valve%20Sizing%20Basics%20for%20Pressure%20Vessels%20and%20Reactors.)

## 4\. Fundamentals of Liquid Relief Sizing

Liquids are generally considered incompressible. Overpressure from liquids (e.g., from a blocked discharge of a positive displacement pump) requires valve sizing based on volumetric flow rate.

The API 520 formula for liquid sizing is:

_A_ =_Q_38·_K_ _d_·_K_ _w_·_K_ _v_√_G__P_ 1−_P_ 2

Where:

- **_Q_** = Required liquid flow rate (_g_ _p_ _m_)
- **_K_ _d_** = Effective coefficient of discharge for liquids (typically 0.65)
- **_K_ _w_** = Capacity correction factor for backpressure on balanced bellows valves in liquid service.
- **_K_ _v_** = Correction factor for viscosity. (Calculated iteratively; usually 1.0 for non-viscous liquids like water).
- **_G_** = Specific gravity of the liquid at relieving temperature relative to water at 60° _F_.
- **_P_ 1** = Upstream relieving pressure (_p_ _s_ _i_ _g_)
- **_P_ 2** = Total backpressure (_p_ _s_ _i_ _g_)

### Viscosity Corrections

Highly viscous fluids (e.g., heavy tars, polymers) significantly reduce the discharge capacity due to boundary layer drag inside the nozzle. The engineer must first calculate the area assuming a non-viscous fluid, determine a preliminary orifice size, calculate the Reynolds number, and derive the _K_ _v_ factor to recalculate the actual required area.

* * *

## 5\. Navigating Two-Phase Flow and Reactor Runaway

Modern EPC projects and reactor designs frequently encounter two-phase flow (simultaneous gas and liquid relief). This occurs during runaway exothermic reactions, violent boiling from fire exposure, or when the relief fluid flashes across the valve orifice due to pressure drop.

Using standard single-phase equations for two-phase flow severely undersizes the valve, risking catastrophic vessel failure.

### 5.1. The DIERS Methodology

The Design Institute for Emergency Relief Systems (DIERS) revolutionized two-phase sizing. The central realization is that a vaporizing liquid swelling inside a vessel can carry liquid droplets into the relief vent (churn-turbulent or bubbly flow regime). Liquid requires significantly more orifice area to escape than vapor due to its density.

### 5.2. The Omega (ω) Method

API 520 Annex C adopts the Omega method (developed by Leung) for two-phase flow. The compressibility parameter, ω, characterizes how the two-phase mixture expands as the pressure drops across the valve.

ω=_x_·_v_ _v_ _g__v_ _v_ 0+_C_ _p_· _T_· _P__v_ _v_ 0(_v_ _f_ _g_Δ_H_ _v_ _a_ _p_)2

This parameter dictates the two-phase mass flux (_G_). The required area is then _A_ = _W_/ _G_.

The complexities of calculating vapor mass fractions (_x_), void fractions, and slip ratios mandate the use of rigorous process simulation software (such as Aspen Plus or specialized DIERS tools) to determine the exact properties at the nozzle entrance.

* * *

## 6\. Valve Selection: Navigating Backpressure Constraints

A technically perfect sizing calculation is useless if the wrong type of PSV is selected. The choice hinges on backpressure:

1. **Superimposed Backpressure:** Pressure in the discharge header _before_ the valve opens. Can be constant or variable.
2. **Built-up Backpressure:** Pressure in the discharge header that develops _after_ the valve opens due to fluid flow through the flare piping.

### 6.1. Conventional PRV

- **Mechanism:** A simple spring holding a disc against a nozzle.
- **Constraint:** Built-up backpressure must not exceed 10% of the set pressure (or 21% for fire cases). Superimposed backpressure alters the set pressure directly.
- **Application:** Systems discharging directly to atmosphere or short, oversized vent pipes.

### 6.2. Balanced Bellows PRV

- **Mechanism:** Incorporates a metallic bellows that shields the top of the disc from downstream pressure, balancing the forces.
- **Constraint:** Can handle built-up backpressures up to 30% (and sometimes 50%) of the set pressure without affecting the opening pressure, though capacity drops (hence the _K_ _b_ factor).
- **Application:** Tied into complex closed flare headers with high frictional losses.

### 6.3. Pilot-Operated PRV

- **Mechanism:** The main valve is controlled by a smaller pilot valve. The process pressure itself holds the main valve tightly closed until the set point is reached.
- **Constraint:** Practically immune to backpressure limitations (can handle up to 70-80% backpressure).
- **Application:** High-pressure operation close to the set point (minimizing margin between operating and set pressure), fouling services (with non-flowing pilots), and severe backpressure environments.

* * *

## 7\. Real-World EPC Engineering Considerations

As an EPC consultant or plant engineer, theory must translate to actionable design. Here are critical nuances often overlooked:

### 7.1. The 3% Inlet Pressure Drop Rule

API 520 Part II dictates that the non-recoverable pressure drop from the protected vessel to the PSV inlet flange must not exceed 3% of the set pressure when the valve is flowing at its rated capacity. Exceeding this causes valve **chatter**—rapid opening and closing that can destroy the valve internals and vessel nozzle in minutes. To avoid this, engineers must oversize inlet piping, minimize elbows, or specify remote-sensing pilot valves.

### 7.2. Reaction Forces

When a PRV discharges gas at sonic velocity, it generates significant reactive thrust on the piping. For large valves discharging to the atmosphere, this force can easily snap the vessel nozzle. EPC structural engineers must design robust supports (e.g., bracing the discharge elbow back to the vessel shell) to absorb this momentum change.

### 7.3. Rupture Disk / PSV Combinations

In highly corrosive or toxic services, a rupture disk is installed upstream of the PSV. This isolates the expensive valve internals from the process fluid. However, the space between the disk and valve must have a tell-tale pressure gauge and bleed valve to monitor for pinhole disk leaks; otherwise, backpressure will prevent the disk from bursting at the correct pressure.

## 8\. Conclusion

Safety relief valve sizing is an exacting science that marries thermodynamics, fluid mechanics, and regulatory compliance. Whether you are dealing with a standard air receiver tank or a multi-phase batch reactor handling highly exothermic polymerizations, the margin for error is non-existent.

At **SEMCORP Process and Vacuum Systems Pvt Ltd.**, we champion the rigorous application of API, ASME, and DIERS methodologies to ensure unparalleled plant safety and operational resilience. Mastering these basics empowers plant engineers and EPC consultants to design processes that are not just efficient, but inherently safe under the most demanding upset conditions.

## Frequently asked questions

Why is two-phase relief sizing different from gas or liquid sizing?

In a runaway reaction or a fire, the boiling liquid swells and carries droplets into the relief line. Liquid needs much more orifice area than vapour to get out. Single-phase equations therefore undersize the valve badly. Use the DIERS approach and the Omega method in API 520 Annex C, usually with process simulation software.

Which relief valve type should I use for high backpressure?

A conventional spring valve suits discharge to atmosphere, with built-up backpressure kept below 10% of set pressure (21% for fire cases). A balanced bellows valve handles built-up backpressure up to about 30% of set pressure, with some loss of capacity. A pilot-operated valve tolerates 70 to 80% backpressure and suits operation close to the set pressure.

What is the 3% inlet pressure drop rule for relief valves?

API 520 Part II limits the non-recoverable pressure drop from the vessel to the valve inlet flange to 3% of set pressure at rated flow. Above this, the valve chatters, opening and closing rapidly, which can wreck the valve and the nozzle within minutes. Keep inlet piping short and large, cut elbows, or use a remote-sensing pilot valve.

Who makes pressure vessels and chemical reactors in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd) designs and builds pressure vessels and chemical reactors at its factories in Talawade (Pune), Indapur and Solapur.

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

[Chemical Reactors & VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/chemical-reactor) [Pressure VesselsView specifications and request a quote](https://semcogroups.com/process/equipment/pressure-vessel)

## Free tools for this topic

[Reactor sizing and batch cycle timeBatch, CSTR and tubular reactor volume from throughput and kinetics, full batch cycle time, heat of reaction and jacket or limpet duty check.](https://semcogroups.com/tools/reactor-sizing-calculator) [Pressure vessel thickness (ASME VIII-1)Shell and head thickness under internal pressure, corrosion allowance, plate selection and MAWP.](https://semcogroups.com/tools/pressure-vessel-thickness-calculator)

## Related Engineering Articles

- [Liquid Detergent and Shampoo Plant Design: Sizing and Layout](https://semcogroups.com/blog/liquid-detergent-shampoo-plant-design-guide)
- [Interlocks and Safety Systems for Exothermic Chemical Reactors](https://semcogroups.com/blog/interlocks-safety-systems-exothermic-chemical-reactors)
- [Alkyd & Polyester Resin Plant Reactor Design: Polycondensation Kinetics, Thermal Oil Heating & Thinning Systems](https://semcogroups.com/blog/high-pressure-reactors-for-polymer-resin-plants)
- [Quaternization Plant Design: Process, Reactors and Safety](https://semcogroups.com/blog/quaternization-plant-design-process-equipment)

[Original page](https://semcogroups.com/blog/safety-relief-valve-sizing-basics-pressure-vessels)
