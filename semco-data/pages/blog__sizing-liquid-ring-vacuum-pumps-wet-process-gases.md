[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Sizing Liquid Ring Vacuum Pumps for Wet Process Gases

Updated 1 December 202610 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Size a liquid ring vacuum pump for wet gas from a mass and heat balance: much of the vapour condenses in the seal liquid, so the pump handles far less volume than the raw inlet flow. Correct the maker's curve for real seal-liquid temperature, keep suction well above the seal liquid's vapour pressure to avoid cavitation, and use a pre-condenser when vapour load is large.

SEMCO designs and builds this

[Vacuum Pumps and Systems manufacturer in Pune, India](https://semcogroups.com/vacuum)

Specifications, sizes we build, and a budget quote for your duty.

[View Vacuum Pumps and Systems](https://semcogroups.com/vacuum)

Vacuum pump and vacuum skid questionnaire

16 questions, Excel. The data we need to size the equipment and prepare an offer.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/vacuum-pump).

Download Excel

## Vacuum pump and vacuum skid questionnaire

Excel file

Name

Email

Phone or WhatsApp

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

1. [Introduction](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#introduction)
2. [Operating Principles of the Liquid Ring Vacuum Pump](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#operating-principles-of-the-liquid-ring-vacuum-pump)
3. [The Impact of Wet Gases on LRVP Capacity](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#the-impact-of-wet-gases-on-lrvp-capacity)
4. [Thermodynamic Variables for Sizing](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#thermodynamic-variables-for-sizing)
5. [Step-by-Step Sizing Methodology](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#step-by-step-sizing-methodology)
6. [Engineering Strategies for Optimization (CAPEX & OPEX)](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#engineering-strategies-for-optimization-capex-opex)
7. [Real-World Industrial Scenario: Multiple-Effect Evaporator (MEE)](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#real-world-industrial-scenario-multiple-effect-evaporator-me)
8. [Conclusion](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#conclusion)
9. [Frequently asked questions](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases#faq)

## Introduction

In the chemical, petrochemical, and pharmaceutical industries, process vacuum systems frequently handle gas streams laden with condensable vapors, corrosive gases, and entrained liquids. Unlike dry vacuum pumps or rotary vane pumps, **Liquid Ring Vacuum Pumps (LRVPs)** are uniquely suited for these demanding applications. The presence of a liquid seal (seal fluid) not only provides the compression mechanism but also acts as a direct-contact condenser, scrubbing medium, and heat sink.

However, sizing an LRVP for "wet" process gases is significantly more complex than sizing for dry air. The interaction between the incoming hot, saturated process gas and the cooler seal fluid fundamentally alters the pump’s capacity. Failure to account for condensation effects, seal fluid vapor pressure, and thermal loading inevitably leads to system undersizing (resulting in failure to achieve target vacuum) or oversizing (resulting in excessive CAPEX and OPEX).

This exhaustive technical guide provides plant engineers, process designers, and EPC consultants with the fundamental principles, thermodynamic considerations, and step-by-step methodologies required to accurately size LRVPs for wet process gases.

* * *

## 1\. Operating Principles of the Liquid Ring Vacuum Pump

To size an LRVP accurately, one must first understand its internal thermodynamics. The pump consists of a multi-bladed impeller mounted eccentrically in a cylindrical casing. A seal liquid (commonly water, but occasionally solvents or oils) is introduced into the casing. As the impeller rotates, centrifugal force pushes the liquid against the casing wall, forming a rotating "liquid ring."

Because the impeller is offset, the blades dip into and out of the liquid ring during each revolution.

1. **Suction Phase:** As blades pull away from the liquid ring, a void is created, drawing process gas into the pump through the inlet port.
2. **Compression Phase:** As the blades re-enter the liquid ring, the trapped gas is compressed.
3. **Discharge Phase:** The compressed gas and a portion of the seal liquid are expelled through the discharge port.

### The Dual Role of Seal Fluid

When handling wet gases, the seal fluid performs two critical thermodynamic functions:

1. **Isothermal Compression:** The intimate contact between the gas and the liquid ring absorbs the heat of compression, resulting in near-isothermal compression.
2. **Direct-Contact Condensation:** If the incoming process gas contains vapors (e.g., steam, solvent) and the seal fluid temperature is lower than the dew point of the gas mixture at the suction pressure, condensation occurs _within_ the pump.

* * *

## 2\. The Impact of Wet Gases on LRVP Capacity

The fundamental challenge in sizing LRVPs for wet gases lies in the phenomenon of internal condensation.

When a mixture of non-condensable gas (e.g., air, nitrogen) and condensable vapor (e.g., water vapor, methanol) enters the pump, the condensable portion will partially or completely condense upon contacting the cooler seal fluid.

### The Condensation Effect (Capacity Boost)

Condensation _reduces_ the actual volume of gas that the pump must compress and discharge. From a volumetric flow perspective, this acts as an effective increase in the pump's capacity. We call this the **Condensation Effect**.

If you select an LRVP based solely on the total inlet actual volumetric flow rate (ACFM or _m_ 3/ _h_) without accounting for condensation, the pump will be significantly oversized.

### The Cavitation Limit

Conversely, the seal liquid exerts its own vapor pressure. As the suction pressure approaches the vapor pressure of the seal liquid at its operating temperature, the seal liquid begins to boil (flash). The vaporized seal liquid occupies space within the impeller buckets, reducing the volume available for the incoming process gas. If the suction pressure drops too close to the seal liquid vapor pressure, the pump capacity drops to zero, and the pump will cavitate, leading to severe mechanical damage.

* * *

## 3\. Thermodynamic Variables for Sizing

Accurate sizing requires a rigorous definition of the process conditions. Plant engineers must compile the following parameters:

### 3.1. Process Gas Parameters

- **Suction Pressure (_P_ _s_):** The required operating pressure at the pump inlet (e.g., 50 mbar(a)).
- **Inlet Temperature (_T_ _i_ _n_):** The temperature of the gas mixture entering the pump.
- **Mass Flow of Non-Condensables (_m__n_ _c_):** e.g., Air, _N_ 2, _O_ 2 (kg/h).
- **Mass Flow of Condensables (_m__c_):** e.g., Water vapor, solvents (kg/h).
- **Molecular Weights:** Of both non-condensable (_M_ _W_ _n_ _c_) and condensable (_M_ _W_ _c_) components.
- **Specific Heat Capacities (_C_ _p_):** For calculating thermal loads.
- **Latent Heat of Vaporization (_h_ _f_ _g_):** Of the condensable components.

### 3.2. Seal Liquid Parameters

- **Seal Liquid Type:** Water, process solvent, ethylene glycol, etc.
- **Supply Temperature (_T_ _s_ _l_, _i_ _n_):** The temperature of the liquid entering the pump.
- **Vapor Pressure Data:** The vapor pressure curve of the seal liquid vs. temperature.
- **Specific Heat Capacity (_C_ _p_, _s_ _l_):** Of the seal liquid.
- **Density (ρ_s_ _l_):** Of the seal liquid.

* * *

Vacuum pumps and systems for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Sizing%20Liquid%20Ring%20Vacuum%20Pumps%20for%20Wet%20Process%20Gases) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Sizing%20Liquid%20Ring%20Vacuum%20Pumps%20for%20Wet%20Process%20Gases.)

## 4\. Step-by-Step Sizing Methodology

The sizing process involves evaluating the mass and heat balances across the pump to determine the _Equivalent Dry Air Capacity_ required.

### Step 1: Calculate the Inlet Gas Mixture Properties

First, determine the partial pressures of the components in the incoming gas mixture. Assuming ideal gas behavior (Dalton's Law):

_P_ _s_=_P_ _n_ _c_+_P_ _c_

Where:

- _P_ _s_ = Total suction pressure
- _P_ _n_ _c_ = Partial pressure of non-condensables
- _P_ _c_ = Partial pressure of condensables (vapors)

Calculate the actual volumetric flow rate (_V_ _i_ _n_) of the mixture at suction conditions:

_V_ _i_ _n_=(_m__n_ _c__M_ _W_ _n_ _c_+_m__c__M_ _W_ _c_)· _R_·_T_ _i_ _n__P_ _s_

_Note: If the mixture is saturated, _P_ _c_ equals the vapor pressure of the condensable component at _T_ _i_ _n_._

### Step 2: Determine the Seal Liquid Temperature Rise (Δ _T_)

The seal liquid absorbs heat from multiple sources. To prevent cavitation, we must calculate the discharge temperature of the seal liquid (_T_ _s_ _l_, _o_ _u_ _t_).

The total heat load (_Q_ _t_ _o_ _t_ _a_ _l_) consists of:

1. **Heat of Compression (_Q_ _w_):** The mechanical energy transferred to the fluid.
2. **Sensible Heat (_Q_ _s_):** Cooling the incoming gas mixture from _T_ _i_ _n_ to _T_ _s_ _l_, _o_ _u_ _t_.
3. **Latent Heat of Condensation (_Q_ _l_):** The heat released by the fraction of vapor that condenses.

_Q_ _t_ _o_ _t_ _a_ _l_=_Q_ _w_+_Q_ _s_+_Q_ _l_

The seal liquid temperature rise is:

Δ _T_ =_Q_ _t_ _o_ _t_ _a_ _l__m__s_ _l_·_C_ _p_, _s_ _l_

Where _m__s_ _l_ is the mass flow rate of the seal liquid.

_Iteration is often required here._ You must assume a Δ _T_, calculate the amount of condensation based on the new seal liquid temperature, recalculate _Q_ _t_ _o_ _t_ _a_ _l_, and verify Δ _T_. A typical Δ _T_ for water-sealed pumps is 5° _C_ to 10° _C_.

### Step 3: Calculate the Vapor Condensed in the Pump

As the gas mixture cools to the discharge seal liquid temperature (_T_ _s_ _l_, _o_ _u_ _t_), the partial pressure of the condensable vapor drops. The remaining vapor mass flow (_m__c_, _r_ _e_ _m_) at the impeller buckets is governed by the vapor pressure of the seal liquid (_P_ _v_, _s_ _l_) at temperature _T_ _s_ _l_, _o_ _u_ _t_.

_m__c_, _r_ _e_ _m_=_m__n_ _c_·(_M_ _W_ _c__M_ _W_ _n_ _c_)·(_P_ _v_, _s_ _l__P_ _s_−_P_ _v_, _s_ _l_)

The mass of vapor condensed (_m__c_ _o_ _n_ _d_) is:

_m__c_ _o_ _n_ _d_=_m__c_−_m__c_, _r_ _e_ _m_

_Crucial Design Note: If the seal fluid is different from the condensable vapor (e.g., a water-sealed pump handling toluene vapor), you must account for the vapor pressures of BOTH liquids in the ring. They will form an immiscible or miscible mixture, altering the effective vapor pressure._

### Step 4: Calculate the Effective Volumetric Flow (_V_ _e_ _f_ _f_)

The pump must handle the volume of the non-condensables plus the volume of the _uncondensed_ vapors, expanded at the suction pressure, minus the volume occupied by the seal liquid vapor.

A simplified correction factor approach is often used by manufacturers. However, rigorously, the effective volume at the impeller is:

_V_ _e_ _f_ _f_=_V_ _i_ _n_−_V_ _c_ _o_ _n_ _d_ _e_ _n_ _s_ _e_ _d_+_V_ _s_ _e_ _a_ _l_\_ _v_ _a_ _p_ _o_ _r_

Most manufacturers provide pump curves based on **Dry Air at 20° _C_ using Water as seal liquid at 15° _C_**. To select a pump from standard curves, you must convert _V_ _e_ _f_ _f_ to an Equivalent Air Volume (_V_ _e_ _q_).

### Step 5: Apply Capacity Correction Factors

Standard curves must be corrected if your operating conditions deviate from standard (Water @ 15°C).

**Seal Liquid Temperature Correction Factor (_F_ _t_):**
If your seal water is warmer than 15° _C_, its higher vapor pressure will displace incoming gas, reducing capacity.

_F_ _t_=_P_ _s_−_P_ _v_, _a_ _c_ _t_ _u_ _a_ _l__P_ _s_−_P_ _v_,15° _C_

Where:

- _P_ _v_, _a_ _c_ _t_ _u_ _a_ _l_ = Vapor pressure of seal water at operating temperature.
- _P_ _v_,15° _C_ = Vapor pressure of seal water at 15°C (17 mbar).

**Gas Density/Specific Gravity Correction:**
For gases significantly lighter or heavier than air, internal slip changes. While often neglected for rough calculations, high-MW gases reduce slip and marginally improve capacity, whereas low-MW gases (like Hydrogen) increase slip, reducing capacity.

### Step 6: Select the Pump

Select a pump model where the rated capacity at the desired suction pressure (_P_ _s_) multiplied by the correction factors meets or exceeds your calculated _V_ _e_ _q_.

Ensure the operating pressure _P_ _s_ is comfortably above the cavitation limit (typically _P_ _s_>_P_ _v_, _a_ _c_ _t_ _u_ _a_ _l_+15 mbar for water).

* * *

## 5\. Engineering Strategies for Optimization (CAPEX & OPEX)

EPC consultants must balance capital cost with long-term operating costs. When sizing systems for wet gases, consider the following optimization strategies.

### 5.1. Pre-Condensation

If the process gas contains a massive condensable load (e.g., >80% steam), installing a **pre-condenser** (shell-and-tube or direct contact) upstream of the LRVP is highly recommended.

- **Benefit:** Condensing the bulk of the vapors _before_ the pump drastically reduces the volumetric flow entering the pump, allowing for a much smaller, cheaper LRVP (lower CAPEX).
- **Requirement:** The cooling water available must be cold enough to condense the vapors at the operating suction pressure.

### 5.2. Seal Liquid Configuration Systems

The arrangement of the seal liquid heavily impacts OPEX and environmental compliance.

1. **Once-Through System:** Fresh seal liquid is continuously supplied and discharged to drain.

   - _Pros:_ Lowest seal liquid temperature, maximizing pump capacity. Lowest CAPEX.
   - _Cons:_ Extremely high water consumption (high OPEX). Unsuitable if process gases are toxic and contaminate the water.

2. **Partial Recirculation:** A portion of the discharged liquid is recirculated, and makeup fluid is added to control temperature.

   - _Pros:_ Reduces water consumption by up to 50%.
   - _Cons:_ Seal liquid temperature is higher than once-through, requiring a slightly larger pump.

3. **Total Recirculation with Heat Exchanger:** The seal fluid is entirely contained, circulating through a heat exchanger (cooled by plant cooling water) before returning to the pump.

   - _Pros:_ Zero continuous water consumption. Mandatory for handling hazardous or solvent vapors (often using the process solvent itself as the seal liquid).
   - _Cons:_ Highest CAPEX. The seal fluid temperature is constrained by the cooling water temperature + heat exchanger approach temperature. This results in the highest seal fluid temperature and necessitates the largest pump size.

### 5.3. Handling Low Vacuum with Ejectors (Hybrid Systems)

An LRVP sealed with 30° _C_ water is limited to a suction pressure of approximately 50-60 mbar(a). If the process requires deeper vacuum (e.g., 10 mbar(a)), a standalone LRVP is insufficient due to cavitation.

The solution is a **Hybrid Vacuum System**: installing a steam jet ejector, air ejector, or mechanical booster (Roots blower) upstream of the LRVP. The ejector/booster compresses the gas from 10 mbar to 60 mbar, discharging into the LRVP which handles the rest of the compression to atmosphere.

* * *

## 6\. Real-World Industrial Scenario: Multiple-Effect Evaporator (MEE)

**The Problem:**
A Zero Liquid Discharge (ZLD) plant requires a vacuum system for a Multiple-Effect Evaporator ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)).

- Suction Pressure: 80 mbar(a)
- Gas Flow: 10 kg/h Air + 150 kg/h Water Vapor at 41° _C_.
- Cooling Water Available: 32° _C_.

**The Pitfall (Incorrect Sizing):**
An inexperienced engineer calculates the total volumetric flow at 80 mbar and 41° _C_ (which is roughly 2,800_m_ 3/ _h_) and selects an LRVP sized for 3,000_m_ 3/ _h_.

Because the cooling water is 32° _C_, a Total Recirculation system will yield a seal water temperature of roughly 36° _C_. At 80 mbar, a massive portion of that 150 kg/h of steam will condense _inside_ the pump. The actual volume the pump needs to handle is far less than 2,800_m_ 3/ _h_. Furthermore, a pump running with a 36° _C_ seal liquid will require significant derating. The selected 3,000_m_ 3/ _h_ pump is massively oversized, wasting power and CAPEX.

**The Solution (Correct Sizing):**
A seasoned EPC consultant installs a shell-and-tube pre-condenser utilizing the 32° _C_ cooling water. The condenser drops the gas temperature, condensing 90% of the steam. The volumetric flow leaving the condenser and entering the pump drops to 300_m_ 3/ _h_.
The consultant selects a much smaller LRVP, coupled with a total recirculation system. The CAPEX of the smaller pump + pre-condenser is significantly lower than the oversized pump, and the OPEX (motor kW) is reduced by 75%.

* * *

## Conclusion

Sizing Liquid Ring Vacuum Pumps for wet process gases is a rigorous exercise in mass and heat transfer, not just volumetric displacement. By accurately assessing the condensation effects, carefully managing seal liquid temperatures, and implementing pre-condensation where viable, process engineers can ensure reliable, cavitation-free vacuum generation while optimizing both capital investment and long-term operating costs.

_For rigorous thermodynamic modeling, B2B process costing, and system selection for ZLD and MEE systems, consult SEMCORP's engineering teams._

## Frequently asked questions

How do you size a liquid ring vacuum pump for wet gas?

Work out the non-condensable and vapour flows, estimate how much vapour condenses in the seal liquid at its outlet temperature, and size the pump on the remaining gas volume converted to equivalent dry air. Then correct the maker's standard curve (usually for 15 °C seal water) for your actual seal-liquid temperature.

What vacuum can a water-sealed liquid ring pump reach?

It is limited by the vapour pressure of the seal water. With 30 °C seal water, a practical working limit is about 50–60 mbar(a). Keep the suction pressure at least about 15 mbar above the seal liquid's vapour pressure to avoid cavitation.

Why use a pre-condenser before a liquid ring pump?

When the gas is mostly vapour, a pre-condenser removes most of it before the pump, so a much smaller pump can be used. The cooling water must be cold enough to condense the vapour at the suction pressure.

How do I reach deeper vacuum than a liquid ring pump allows?

Add a booster stage ahead of it, such as a mechanical Roots booster or a steam or air ejector. The booster compresses from the process pressure, for example 10 mbar, up to a pressure the liquid ring pump handles comfortably.

Who manufactures vacuum pumps and systems in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds vacuum pumps and systems, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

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

## Free tools for this topic

[Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time)

## Related Engineering Articles

- [Dry Screw Vacuum Pumps for Solvent Recovery: Sizing and Protection](https://semcogroups.com/blog/dry-screw-vacuum-pump-solvent-recovery-sizing)
- [Twin Lobe Roots Vacuum Booster: When and How to Add One](https://semcogroups.com/blog/roots-vacuum-booster-when-how-to-add)
- [Rotary Vane vs. Twin Lobe Roots Vacuum Booster Packages: Engineering Buyer Comparison Guide](https://semcogroups.com/blog/rotary-vane-vs-twin-lobe-roots-vacuum-booster)
- [Dry Screw Vacuum Pump vs. Liquid Ring Vacuum Pump Comparison Guide](https://semcogroups.com/blog/dry-screw-vs-liquid-ring-vacuum-pump-comparison)
- [Sizing Vapor-Liquid Knockout Drums: Rules of Thumb](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb)

[Original page](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases)
