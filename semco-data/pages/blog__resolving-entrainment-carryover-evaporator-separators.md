[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Resolving Entrainment and Carryover in Evaporator Vapor Separators

15 June 20269 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In this article

1. [Introduction to Liquid Carryover in Evaporation Systems](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#introduction-to-liquid-carryover-in-evaporation-systems)
2. [Vapor Velocity and Droplet Disengagement](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#vapor-velocity-and-droplet-disengagement)
3. [Demister Pad Design and Failure Modes](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#demister-pad-design-and-failure-modes)
4. [Cyclonic Separation Efficiency and Geometry](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#cyclonic-separation-efficiency-and-geometry)
5. [Liquid Level Control and Residence Time](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#liquid-level-control-and-residence-time)
6. [Thermodynamics and Flashing](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#thermodynamics-and-flashing)
7. [Conclusion](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators#conclusion)

## Introduction to Liquid Carryover in Evaporation Systems

In industrial evaporation processes, such as [Multi-Effect Evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator) (MEE), [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR), and Agitated Thin Film Dryers (ATFD) operating under Zero Liquid Discharge (ZLD) paradigms, the purity of the evaporated solvent (typically water) is paramount. Liquid carryover, or entrainment, occurs when fine droplets of the concentrated liquor are carried along with the vapor stream exiting the vapor-liquid separator (VLS).

Entrainment significantly deteriorates the condensate quality, leading to increased Biological Oxygen Demand (BOD), Chemical Oxygen Demand (COD), and Total Dissolved Solids (TDS) in the recovered water. Furthermore, entrained solutes can foul downstream heat transfer surfaces, such as the shell side of subsequent calandrias or the impellers of MVR compressors, leading to increased OPEX, unexpected downtime, and premature equipment failure.

This troubleshooting guide provides an exhaustive engineering analysis of the root causes of entrainment and carryover in evaporator vapor separators and outlines strategic interventions to resolve these operational bottlenecks, focusing on demister pad design, cyclonic separation efficiency, vapor velocity considerations, and liquid level control.

## 1\. Vapor Velocity and Droplet Disengagement

The fundamental principle governing vapor-liquid separation is gravity settling. For a droplet to fall back into the liquid phase rather than being swept away by the vapor, its terminal settling velocity (_V_ _t_) must exceed the upward vapor velocity (_V_ _v_).

### 1.1 The Souders-Brown Equation

The maximum allowable vapor velocity in a separator is determined using the empirical Souders-Brown equation:

_V_ _m_ _a_ _x_= _K_ √ρ_L_−ρ_v_ρ_v_

Where:

- _V_ _m_ _a_ _x_ = Maximum allowable vapor velocity (m/s)
- _K_ = Souders-Brown capacity factor (m/s), dependent on separator geometry and internals
- ρ_L_ = Density of the liquid phase (kg/m³)
- ρ_v_ = Density of the vapor phase (kg/m³)

### 1.2 Troubleshooting High Vapor Velocities

When the actual vapor velocity _V_ _v_ approaches or exceeds _V_ _m_ _a_ _x_, entrainment is inevitable. This typically occurs under the following scenarios:

- **Operation Beyond Design Capacity:** Operating the evaporator at a feed rate or evaporation rate higher than the nameplate capacity linearly increases vapor volumetric flow, pushing _V_ _v_ past critical limits.
- **Lower Operating Pressures (Higher Vacuum):** In a vacuum evaporation system, maintaining a pressure lower than the design point increases the specific volume of the vapor. For a given mass flow rate of vapor, this drastically increases the volumetric flow rate and, consequently, the vapor velocity.
- **Surging and Boiling Point Elevation (BPE) Fluctuations:** Sudden drops in operating pressure can cause "flash" boiling or foaming, resulting in sudden surges in vapor velocity that overwhelm the separator.

**Engineering Interventions:**

- **Capacity Derating:** If the system is consistently over-taxed, derating the throughput is the most immediate fix, though often economically undesirable.
- **Vacuum Regulation:** Ensure strict control over the vacuum system. Implement highly responsive PID control on the vacuum breaker valves or ejector motive steam to maintain stable operating pressure.
- **Separator Retrofitting:** If high throughput is required, modifying the separator vessel by expanding its diameter (to reduce _V_ _v_) might be necessary, though this is a significant CAPEX intervention.

## 2\. Demister Pad Design and Failure Modes

Demister pads (mist eliminators) are critical internals designed to coalesce microscopic droplets (typically 1-10 microns) that cannot be separated by gravity alone. They operate via inertial impaction, direct interception, and Brownian diffusion.

### 2.1 Types of Mist Eliminators

- **Wire Mesh Demisters:** The most common type, composed of knitted wire mesh. They offer high efficiency (up to 99.9% for >3 micron droplets) and low pressure drop but are highly susceptible to fouling.
- **Vane Pack (Chevron) Demisters:** Consist of corrugated plates. They handle higher liquid loads and are less prone to fouling than wire mesh, but are generally less efficient for very fine mist (<10 microns).
- **Fiber Bed Mist Eliminators:** Used for sub-micron particle removal, often in specialized chemical recovery, but typically exhibit high pressure drops.

### 2.2 Diagnosing Demister Pad Failures

Carryover despite the presence of a demister pad usually points to one of the following failure modes:

- **Fouling and Plugging:** In concentrating viscous or crystallizing solutions (e.g., high TDS brine in ZLD), solutes can crystallize on the wire mesh. This reduces the free area, locally increasing vapor velocity and pressure drop, leading to re-entrainment or "flooding" of the pad.
- **Flooding:** Occurs when the liquid drainage rate from the pad is less than the liquid capture rate. The pad becomes saturated, and the vapor simply tears large droplets from the top surface of the pad.
- **Channeling/Bypass:** If the demister is not properly sealed against the separator walls or support ring, high-velocity vapor will bypass the pad entirely, carrying mist with it.
- **Corrosion/Mechanical Degradation:** Aggressive liquors or high-velocity impingement can degrade the wire mesh, creating holes that allow unhindered vapor passage.

**Engineering Interventions and Maintenance:**

- **Upgrading Demister Metallurgy:** Switch from standard SS304/316 to exotic alloys (e.g., Titanium, Hastelloy, Duplex SS) if corrosion is the culprit.
- **Transitioning to Vane Packs:** For highly fouling applications, replacing wire mesh with vane packs (Chevrons) sacrifices some fine droplet efficiency for operational stability and continuous run time.
- **Implementing Wash Systems:** Install Continuous or Intermittent Wash Nozzles ( [CIP](https://semcogroups.com/process/equipment/cip-system)) above and below the demister pad. Spraying clean condensate during operation can dissolve crystallized salts and wash away suspended solids, preventing pad blinding.
- **Proper Sealing:** During turnarounds, meticulously inspect the annular space between the demister pad and the vessel wall. Ensure the use of appropriate gaskets or wire mesh stuffing to prevent bypass.

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Resolving%20Entrainment%20and%20Carryover%20in%20Evaporator%20Vapor%20Sepa) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Resolving%20Entrainment%20and%20Carryover%20in%20Evaporator%20Vapor%20Separators.)

## 3\. Cyclonic Separation Efficiency and Geometry

Many modern evaporator designs, especially falling film and forced circulation types, utilize tangential inlets into the vapor separator to induce a cyclonic (centrifugal) separation effect. The centrifugal force acts on the liquid droplets, driving them to the vessel wall where they coalesce and drain.

### 3.1 Principles of Cyclonic Separation

The separation efficiency of a cyclone separator is a function of the inlet velocity, the vessel diameter, and the physical properties of the phases. The critical diameter of a droplet (_d_ _p_) that can be separated with 50% efficiency is given by the cut size equation. A higher inlet velocity increases the centrifugal force (_F_ _c_= _m_·_V_ 2/ _r_), enhancing separation.

### 3.2 Troubleshooting Cyclonic Separators

If a cyclonic separator is failing to disengage liquor, consider the following parameters:

- **Inlet Velocity Too Low:** If the system is running at partial load (turn-down), the tangential inlet velocity may drop below the critical threshold required to generate sufficient centrifugal force. Gravity settling must then take over, which the vessel may not be sized for.
- **Inlet Velocity Too High (Shear):** Paradoxically, excessively high inlet velocities can shear the liquid film entering the vessel, creating a high population of ultra-fine aerosol droplets (secondary atomization) that are too small to be separated centrifugally and easily bypass demister pads.
- **Incorrect Inlet Geometry:** The tangential inlet must enter smoothly. Abrupt expansions or poor weld finishes can cause turbulence that disrupts the cyclonic vortex, leading to liquid entrainment into the central vapor core.
- **Vortex Finder Issues:** The central vapor outlet (vortex finder) must extend deep enough to prevent short-circuiting of the inlet stream directly into the outlet, but not so deep that it dips into the turbulent liquid pool.

**Engineering Interventions:**

- **Inlet Modification:** For systems chronically operating at low turn-down, modifying the inlet nozzle to reduce its cross-sectional area (e.g., inserting a restrictive sleeve) can artificially boost inlet velocity and restore cyclonic action.
- **Vortex Breakers:** Ensure proper vortex breakers are installed at the bottom liquid outlet. A strong vortex extending into the liquid outlet can cause gas entrainment into the liquid pump, but an unstable flow field can also disrupt the overhead separation.
- **Computational Fluid Dynamics (CFD):** For persistent, unexplained carryover in custom geometries, a CFD study is highly recommended to visualize the flow field, identify dead zones, turbulence hotspots, and short-circuiting paths.

## 4\. Liquid Level Control and Residence Time

The liquid inventory at the bottom of the vapor separator serves multiple functions: providing NPSH (Net Positive Suction Head) for the recirculation or transfer pump, acting as a surge volume, and allowing dissolved gases to escape.

### 4.1 The Impact of High Liquid Levels

Maintaining an excessively high liquid level is one of the most common operational causes of carryover:

- **Reduced Disengagement Space:** A high liquid level physically reduces the vertical distance between the liquid surface and the vapor outlet (or demister pad). This reduces the residence time of the vapor in the vessel, limiting gravity settling.
- **Re-entrainment from the Surface:** The tangential entry of vapor and liquid creates a highly turbulent liquid surface, often with a central vortex and splashing. If the level is too close to the vapor outlet, splashing droplets can be directly sucked into the vapor stream.
- **Submergence of the Inlet:** If the liquid level rises above the bottom of the tangential inlet, the incoming high-velocity two-phase mixture will violently impact the liquid pool. This creates massive splashing, foaming, and mist generation that overloads the separation space.

### 4.2 Troubleshooting Level Control Loops

- **Sensor Calibration:** Ensure level transmitters (e.g., DP cells, radar, or ultrasonic) are accurately calibrated for the specific gravity of the operating liquor at the operating temperature. Density variations during concentration can cause significant reading errors.
- **Foaming Issues:** Foaming is a severe operational challenge, often caused by organics, fine suspended solids, or proteins in the feed. Foam dramatically increases the effective liquid level and carries liquid directly into the vapor phase. Standard DP cells often misread foam as a lower level than reality.
- **Control Loop Tuning:** Sluggish PID tuning of the level control valve (either on the feed or the product discharge) can lead to oscillations and periodic high-level excursions.

**Engineering Interventions:**

- **Strict Level Management:** Establish strict Standard Operating Procedures (SOPs) for maintaining the liquid level at the lower quartile of the sight glass. The operating level must _always_ remain significantly below the tangential inlet nozzle.
- **Anti-Foam Dosing:** Implement an automated, proportional [dosing system](https://semcogroups.com/process/equipment/dosing-system) for anti-foaming agents. Carefully select food-grade or process-compatible silicon or non-silicon defoamers based on the application.
- **Upgrading Level Instrumentation:** In foaming applications, replace DP cells with guided wave radar or differential pressure transmitters with extended diaphragm seals to improve reliability.
- **Vessel Sizing:** During the design phase, ensure the Hold-Up Volume is correctly sized based on a 3-5 minute residence time at maximum flow, without encroaching on the necessary vapor disengagement height (typically 1.5 to 2.5 times the vessel diameter above the inlet).

## 5\. Thermodynamics and Flashing

In many MEE configurations, liquor is transferred from a higher-pressure effect to a lower-pressure effect. As the liquor enters the lower-pressure separator, it is superheated relative to the new environment.

### 5.1 Flash Boiling Dynamics

The sudden pressure drop causes a portion of the sensible heat to convert into latent heat, causing rapid "flash" evaporation.

- **Violent Flashing:** If the pressure differential (and thus temperature differential) is too large, the flashing process is violent. The liquid "explodes" into vapor, creating a massive volume of fine mist and disrupting the normal flow patterns within the separator.

**Engineering Interventions:**

- **Flash Vessels (Flash Boxes):** Instead of introducing superheated liquor directly into the vapor separator, route it through an external flash box or a dedicated flash chamber. This allows the violent flashing to occur in a separate vessel, and the resulting vapor and liquid can be introduced more gently into the main separator.
- **Inlet Distributors:** Use internal flash distributors (e.g., tangential horns or slotted pipes) to dissipate the kinetic energy of the flashing mixture and direct the liquid downwards while allowing the vapor to escape upwards, minimizing secondary entrainment.

## Conclusion

Resolving liquid carryover in evaporator vapor separators requires a holistic engineering approach that goes beyond simply blaming the demister pad. It necessitates a thorough audit of the operating parameters relative to the original design envelope, particularly focusing on vapor velocities and the impact of operating pressures.

Plant engineers must routinely monitor condensate quality (conductivity is an excellent real-time proxy for TDS carryover), maintain strict control over liquid levels, and ensure that vacuum systems are exceptionally stable. During maintenance windows, rigorous inspection of internal hardware—specifically demister sealing and inlet geometry—is crucial. By systematically addressing vapor dynamics, mechanical internals, level control, and thermodynamic flashing, facilities can ensure high-purity condensate, protect downstream capital equipment, and maintain high overall equipment effectiveness (OEE) in complex evaporation and ZLD processes.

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

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Vapour-liquid separator sizingSouders-Brown sizing of knockout drums and evaporator vapour separators: diameter, height and velocity check.](https://semcogroups.com/tools/vapor-liquid-separator-sizing)

## Related Engineering Articles

- [Mechanical Vapor Recompression (MVR) Evaporators: Advanced Engineering Guide](https://semcogroups.com/blog/mvr-evaporator-engineering-guide)
- [Optimizing Cooling Water Flow Rates in Vapor Condensers: A Rigorous Engineering Guide](https://semcogroups.com/blog/optimizing-cooling-water-vapor-condensers)
- [Thermal Vapor Recompression (TVR) vs Steam Ejectors for Energy Efficiency](https://semcogroups.com/blog/tvr-vs-steam-ejector-energy-efficiency)
- [Sizing Vapor-Liquid Knockout Drums: Rules of Thumb](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb)

[Original page](https://semcogroups.com/blog/resolving-entrainment-carryover-evaporator-separators)
