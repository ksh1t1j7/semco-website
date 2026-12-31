[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Stripping Volatile Organic Compounds (VOCs) Prior to ZLD Treatment: A Comprehensive Engineering Guide

23 June 202611 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In this article

1. [Introduction: The Criticality of Upstream VOC Removal in ZLD](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#introduction-the-criticality-of-upstream-voc-removal-in-zld)
2. [Thermodynamic Fundamentals of Stripping](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#thermodynamic-fundamentals-of-stripping)
3. [Steam Stripping Columns: Design and Operation](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#steam-stripping-columns-design-and-operation)
4. [Column Internals: Tray vs. Packed Configurations](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#column-internals-tray-vs-packed-configurations)
5. [Preventing VOC Carryover to Pure Condensate](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#preventing-voc-carryover-to-pure-condensate)
6. [Real-World Industrial Scenarios](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#real-world-industrial-scenarios)
7. [Conclusion](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment#conclusion)

## 1\. Introduction: The Criticality of Upstream VOC Removal in ZLD

In the rigorous landscape of modern industrial wastewater treatment, Zero Liquid Discharge (ZLD) systems stand as the ultimate solution for environmental compliance and water recovery. However, plant engineers, process designers, and EPC consultants frequently encounter a formidable challenge: the presence of Volatile Organic Compounds (VOCs) in the raw effluent.

When VOC-laden wastewater is fed directly into thermal evaporation systems—such as [Multi-Effect Evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator) (MEE), Agitated Thin Film Dryers (ATFD), or [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) units—these low-boiling organics preferentially partition into the vapor phase alongside the water vapor. Upon condensation, the VOCs contaminate the recovered water, defeating the primary objective of a ZLD system: producing high-purity condensate suitable for process reuse or boiler feed water (BFW). Furthermore, volatile organics can cause severe foaming in the evaporator calandrias, depress the heat transfer coefficient (U-value), and pose significant explosive and toxicity hazards.

To circumvent these operational bottlenecks, stripping VOCs upstream of the thermal evaporation train is an essential unit operation. Stripping—most commonly steam stripping for high-load industrial applications—selectively transfers the volatile components from the aqueous liquid phase into a vapor gas phase. This exhaustive guide explores the thermodynamic fundamentals of VOC stripping, the mechanical design of stripping columns (including tray vs. packed internals), and advanced operational strategies to absolutely prevent VOC carryover into downstream ZLD condensate.

## 2\. Thermodynamic Fundamentals of Stripping

The design and optimization of a stripping column are deeply rooted in chemical thermodynamics, specifically phase equilibria. The ability to separate a VOC from water depends on its volatility relative to water at the operating pressure and temperature.

### 2.1 Henry's Law and the Partition Coefficient

For dilute solutions, which are typical in wastewater applications (where VOC concentrations range from a few parts per million to low percentages), the vapor-liquid equilibrium (VLE) is governed by Henry’s Law:

_P_ _i_=_H_ _i_·_x_ _i_

Where:

- **_P_ _i_** is the partial pressure of the volatile component _i_ in the vapor phase (atm or Pa).
- **_H_ _i_** is the Henry’s Law constant for component _i_ in water at the given temperature (atm/mole fraction).
- **_x_ _i_** is the mole fraction of component _i_ in the liquid phase.

A high Henry’s constant indicates that the VOC strongly prefers the vapor phase, making it highly "strippable." Compounds like toluene, benzene, and trichloroethylene have high _H_ _i_ values. Conversely, highly soluble or hydrogen-bonding organics like methanol, ethanol, and acetone have much lower Henry's constants and require significantly more energy (and theoretical stages) to strip.

Furthermore, the Henry's Law constant is highly temperature-dependent, generally following the Van 't Hoff equation:

ln(_H_ _i_)= _A_ −_B__T_

Because _H_ _i_ increases with temperature, operating the stripper at higher temperatures (e.g., using live steam) dramatically enhances stripping efficiency compared to ambient air stripping.

### 2.2 Relative Volatility (α)

The relative volatility (α) between the VOC (_i_) and water (_w_) dictates the ease of separation and is defined as:

α_i_, _w_=_y_ _i_/_x_ _i__y_ _w_/_x_ _w_=_K_ _i__K_ _w_

Where _K_ is the vapor-liquid equilibrium ratio (_K_ = _y_/ _x_).

- If **α≫1**, the VOC is easily stripped.
- If **α≈1**, separation by simple stripping is nearly impossible, often indicating the presence of an azeotrope.
- If **α<1**, water is more volatile than the organic, meaning the organic cannot be stripped and will concentrate in the bottoms (a situation typically handled by specialized distillation or extraction, not standard stripping).

### 2.3 The Stripping Factor (_S_)

The stripping factor is a dimensionless parameter critical for determining the number of theoretical stages (_N_) required for a specific separation efficiency. It is defined as:

_S_ =_K_ _i_· _V__L_

Where:

- **_V_** is the molar flow rate of the stripping vapor (e.g., steam).
- **_L_** is the molar flow rate of the liquid wastewater.

For effective operation, the stripping factor must typically be greater than 1.0 (ideally between 1.5 and 3.0). A higher _S_ reduces the number of theoretical stages required but increases the steam demand (OPEX). An optimal balance must be struck by the process designer.

## 3\. Steam Stripping Columns: Design and Operation

In ZLD pretreatment, steam stripping is the industry standard due to its dual action: it provides the thermal energy to raise the wastewater to its boiling point (maximizing Henry's constants) and supplies the vapor sweep gas to carry the VOCs away.

### 3.1 Operating Principles

A continuous steam stripper operates by introducing pre-heated wastewater at the top of a vertical column. The liquid flows downward by gravity, cascading over column internals. Simultaneously, stripping steam is injected at the bottom of the column (or generated via a reboiler) and flows upward. This counter-current contact maximizes the mass transfer driving force.

The vapor leaving the top of the column is rich in VOCs and water vapor. This overhead stream is typically routed to a condenser system. The liquid leaving the bottom of the column is the "stripped effluent," containing trace VOCs below the target limit, ready to be fed to the MEE/MVR plant.

### 3.2 Direct Steam Injection vs. Reboilers

**Direct Steam Injection:**

- Live steam is sparged directly into the base of the column.
- **Advantages:** Lower CAPEX (no reboiler required), handles fouling/scaling wastewater excellently since there is no heat exchanger surface to scale.
- **Disadvantages:** The condensed steam adds to the total volume of wastewater that must ultimately be processed by the downstream ZLD plant, slightly increasing the ZLD OPEX.

**Indirect Heating ( [Reboilers](https://semcogroups.com/process/equipment/reboiler)):**

- A thermosyphon or kettle reboiler vaporizes a portion of the bottoms liquid to generate the stripping vapor.
- **Advantages:** Does not add water mass to the effluent, preserving the volumetric load on the MEE.
- **Disadvantages:** High risk of scaling and fouling on the reboiler tubes, especially since industrial effluents often contain high Total Dissolved Solids (TDS) and hardness. Requires higher CAPEX.

For ZLD pretreatment, where effluents are often heavily loaded with salts and suspended solids, direct steam injection is generally preferred by EPC consultants to ensure continuous uptime and minimize maintenance.

### 3.3 Steam-to-Feed Ratio Optimization

The Steam-to-Feed (_S_/ _F_) ratio is the most critical operational parameter. Typical _S_/ _F_ ratios range from 5% to 15% by mass, depending on the VOC volatility and required removal efficiency.

- **Under-steaming:** Fails to provide an adequate stripping factor, leaving VOCs in the bottoms which will foul the MEE condensate.
- **Over-steaming:** Wastes thermal energy, causing excessive OPEX, and overloads the overhead condensers.

Process engineers often utilize simulation software (like Aspen Plus or HYSYS) using appropriate property packages (e.g., NRTL, UNIQUAC) to model the VLE and pinpoint the optimal _S_/ _F_ ratio that achieves the target bottoms specification (e.g., < 10 ppm VOCs) at minimum energy cost.

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Stripping%20Volatile%20Organic%20Compounds%20(VOCs)%20Prior%20to%20ZLD%20Tre) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Stripping%20Volatile%20Organic%20Compounds%20(VOCs)%20Prior%20to%20ZLD%20Treatment%3A%20A%20Comprehens.)

## 4\. Column Internals: Tray vs. Packed Configurations

The selection of column internals dictates the mass transfer efficiency, hydraulic capacity, and the system's resilience to fouling. This is a critical decision in ZLD design.

### 4.1 Tray Columns

Tray columns consist of horizontal plates spaced throughout the column. Common types include sieve trays, valve trays, and bubble-cap trays.

- **Sieve Trays:** Simple flat plates with perforated holes. They offer good capacity and moderate efficiency but have a narrow turndown ratio. They are somewhat prone to weeping at low vapor rates.
- **Valve Trays:** Equip the perforations with liftable valves that adjust to the vapor flow. They offer a much wider operating range and excellent efficiency.
- **Bubble-Cap Trays:** Feature risers covered by inverted caps. They completely prevent liquid weeping, even at zero vapor flow, but have high pressure drops and are expensive.

**Pros for ZLD Pretreatment:**
Trays are highly recommended when the wastewater contains suspended solids, high scaling potential (e.g., calcium, silica), or polymerizing organics. Trays are mechanically robust and can be physically cleaned (hydro-jetted) during plant turnarounds. Sieve trays with large hole diameters or specialized dual-flow trays are often specified for "dirty" effluents.

### 4.2 Packed Columns

Packed columns use either random packing (e.g., Pall rings, Raschig rings, Intalox saddles) or structured packing (corrugated metal sheets) to provide a large surface area for vapor-liquid contact.

- **Random Packing:** dumped into the column. Materials can be metal, plastic, or ceramic depending on the chemical compatibility (e.g., highly acidic effluents).
- **Structured Packing:** Provides very high efficiency (low HETP) and very low pressure drop but is extremely sensitive to fouling.

**Pros and Cons for ZLD Pretreatment:**
Packed columns generally offer lower pressure drops and higher efficiency for clean liquids. However, in ZLD applications, raw effluents are rarely clean. Packing acts as an excellent filter for suspended solids and a nucleation site for scaling. Once packing is fouled or plugged, it leads to channeling (severe loss of mass transfer efficiency) and high pressure drop. Cleaning fouled packing is notoriously difficult, often requiring complete replacement. Therefore, packed columns are generally avoided in heavy industrial wastewater stripping unless the feed is rigorously filtered and softened beforehand.

### 4.3 Internals Selection Matrix

| Parameter | Tray Columns (Sieve/Valve) | Packed Columns (Random) |
| --- | --- | --- |
| **Fouling/Scaling Resistance** | High (can be mechanically cleaned) | Low (prone to plugging) |
| **Pressure Drop** | Higher | Lower |
| **Suspended Solids Tolerance** | Good | Poor |
| **Turndown Ratio** | Moderate to High (Valve) | Moderate |
| **CAPEX** | Generally Higher | Generally Lower |
| **Best ZLD Application** | Primary choice for raw, dirty effluents | Suitable only for pre-filtered, low-TDS streams |

## 5\. Preventing VOC Carryover to Pure Condensate

The ultimate metric of a successful stripping operation is the purity of the downstream ZLD condensate. If the stripper fails, VOCs pass into the MEE. In the MEE, the water is boiled, and the VOCs immediately flash into the vapor phase. When this vapor condenses in the surface condensers to form the recovered water, the VOCs condense with it, rendering the water unfit for reuse.

Preventing this requires stringent design at the stripper's overhead section.

### 5.1 Overhead Condenser Design

The vapor leaving the top of the stripper is a mixture of steam and concentrated VOCs. This stream is routed to an overhead condenser system, typically configured in two stages:

1. **Primary Condenser:** Uses cooling water to condense the bulk of the steam and the heavier, condensable VOCs. This creates a two-phase liquid mixture (aqueous and organic) which is sent to a decanter (phase separator).
2. **Secondary (Vent) Condenser:** Uses chilled water or brine to capture highly volatile organics that remained in the non-condensable gas (NCG) stream from the primary condenser.

### 5.2 Decantation and Reflux Strategies

The condensate from the primary condenser enters a decanter where it separates into an organic layer and an aqueous layer (assuming the VOCs are immiscible and their concentration exceeds solubility limits).

- **Organic Phase:** Decanted and recovered for solvent recycling or sent to an incinerator (Thermal Oxidizer).
- **Aqueous Phase (Reflux):** This layer is saturated with VOCs. It is crucial _not_ to mix this back with the treated bottoms. Instead, it must be refluxed back to the top of the stripping column for re-stripping.

Failure to properly size the decanter for adequate residence time will result in organic carry-under in the aqueous phase. If this saturated aqueous phase is bypassed or mishandled, it becomes a severe source of carryover.

### 5.3 Non-Condensable Gas (NCG) Handling

Even after a chilled vent condenser, the residual vapor will contain trace VOCs and non-condensable gases (like dissolved air released from the wastewater). This stream cannot be vented directly to the atmosphere due to environmental regulations. It is typically routed to a VOC abatement system, such as:

- Catalytic Oxidation (CATOX)
- Regenerative Thermal Oxidation (RTO)
- Active Carbon Adsorption

Ensuring backpressure control on the NCG vent line is critical to maintain steady pressure within the stripping column, which stabilizes the VLE and ensures constant stripping efficiency.

## 6\. Real-World Industrial Scenarios

### 6.1 Scenario A: Pharmaceutical API Manufacturing

A pharmaceutical plant generates 100 m³/day of effluent containing 5,000 ppm of Dichloromethane (DCM) and 2,000 ppm of Methanol, alongside 4% inorganic salts.

- **Engineering Challenge:** DCM is highly volatile but immiscible, while Methanol is completely miscible and forms hydrogen bonds with water, making it harder to strip.
- **Solution:** A tall tray column (e.g., 20-25 actual trays) is required due to the difficulty of stripping methanol. Direct steam injection is utilized to avoid salt scaling on reboilers. The overhead condenser system must be heavily chilled (brine) due to DCM's low boiling point (39.6°C). The condensed DCM is recovered in a decanter, while the methanol-rich aqueous phase is refluxed to the column. The bottoms, now containing < 10 ppm VOC, are safely fed to the MEE for salt crystallization.

### 6.2 Scenario B: Petrochemical Effluent (Sour Water)

A petrochemical facility needs to treat sour water containing 8,000 ppm of Benzene and high levels of dissolved _H_ 2 _S_ and _N_ _H_ 3.

- **Engineering Challenge:** Benzene is a known carcinogen with strict environmental limits. _H_ 2 _S_ and _N_ _H_ 3 require careful pH management to strip effectively.
- **Solution:** Benzene is highly strippable (high Henry's constant). A standard steam stripper with valve trays is employed. Benzene easily travels overhead and is condensed and decanted for recovery. To handle the dissolved gases, a two-stage stripping process or pH adjustment (acidification to strip _H_ 2 _S_, followed by alkalization to strip _N_ _H_ 3) might be necessary prior to feeding the MEE. Preventing Benzene carryover is critical, as any presence in the MEE condensate would violate cooling tower makeup water regulations.

## 7\. Conclusion

The integration of a robust VOC stripping column is not an optional accessory, but a fundamental prerequisite for the successful operation of a Zero Liquid Discharge system treating organic-laden effluents. By mastering the thermodynamic principles of Henry's Law, carefully selecting column internals (favoring trays for fouling effluents), optimizing steam-to-feed ratios, and meticulously designing the overhead condensation and reflux circuits, plant engineers can ensure that volatile organics are completely decoupled from the evaporation process.

Investing in a well-designed stripping pre-treatment system protects the immense CAPEX of the MEE/MVR plant, ensures maximum heat transfer efficiency, and guarantees that the ultimate goal of ZLD—the recovery of pristine, reusable water—is achieved consistently and safely.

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

[Zero liquid discharge (ZLD) plantsEffluent to reusable water and dry salts with MEE or MVR evaporators and ATFD.](https://semcogroups.com/process/technology/zero-liquid-discharge)

## Free tools for this topic

[ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator)

## Related Engineering Articles

- [High-Pressure Stripping & Evaporation Systems for Petrochemical Effluent & Sour Water Treatment](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries)
- [Zero Liquid Discharge Systems for Textile & Dyeing Unit Effluents: Engineering Guide](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide)
- [FGD Blowdown Treatment & ZLD Engineering in Power Stations](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
- [ZLD Evaporators & Crystallizers for High Chloride Tannery Wastewater](https://semcogroups.com/blog/zld-for-leather-tannery-effluent-treatment)

[Original page](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment)
