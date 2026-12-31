[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# Sizing Vapor-Liquid Knockout Drums: Rules of Thumb

15 June 202611 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In this article

1. [Fundamental Principles of Phase Separation](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#fundamental-principles-of-phase-separation)
2. [Establishing Target Droplet Sizes](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#establishing-target-droplet-sizes)
3. [The Souders-Brown K-Factor: Rules of Thumb](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#the-souders-brown-k-factor-rules-of-thumb)
4. [Selecting Vessel Orientation: Vertical vs. Horizontal](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#selecting-vessel-orientation-vertical-vs-horizontal)
5. [Step-by-Step Sizing of a Vertical Knockout Drum](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#step-by-step-sizing-of-a-vertical-knockout-drum)
6. [Step-by-Step Sizing of a Horizontal Knockout Drum](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#step-by-step-sizing-of-a-horizontal-knockout-drum)
7. [Nozzle Sizing, Inlet Devices, and Internals](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#nozzle-sizing-inlet-devices-and-internals)
8. [Real-World B2B Applications and Scenarios](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#real-world-b2b-applications-and-scenarios)
9. [Conclusion](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb#conclusion)

In the rigorous environment of modern chemical processing, Zero Liquid Discharge (ZLD) plants, and petroleum refineries, **Vapor-Liquid Knockout (KO) Drums** serve as essential safeguards. Also referred to as flash drums, vapor-liquid separators, or knock-out pots, these vessels are designed to remove entrained liquid droplets from a continuous vapor stream. Whether positioned at a compressor's suction nozzle to prevent mechanical devastation or in a flare network to mitigate flaming liquid rain, the proper sizing of KO drums is paramount.

For plant engineers and EPC (Engineering, Procurement, and Construction) consultants, sizing these vessels requires a blend of rigorous thermodynamic principles, fluid mechanics, and practical rules of thumb forged through decades of operational experience.

This guide provides an exhaustive, highly technical examination of the principles, methodologies, and rules of thumb governing the sizing of both vertical and horizontal vapor-liquid knockout drums.

## 1\. Fundamental Principles of Phase Separation

The core mechanism governing liquid removal in a standard knockout drum is **gravity settling**. As a vapor stream carrying entrained liquid droplets enters the vessel, its velocity decreases significantly due to the sudden expansion in cross-sectional area.

If the upward or horizontal velocity of the vapor is lower than the terminal settling velocity of the liquid droplets, gravity pulls the droplets to the bottom of the drum.

### 1.1 The Terminal Settling Velocity (_U_ _T_)

The terminal velocity is the constant downward speed achieved by a droplet when the gravitational force is exactly balanced by the buoyant and aerodynamic drag forces. For most industrial applications, droplet flow falls within the transitional or turbulent regimes, making the **Souders-Brown Equation** the bedrock of KO drum sizing:

_U_ _T_= _K_ √ρ_L_−ρ_V_ρ_V_

Where:

- _U_ _T_ = Terminal settling velocity of the liquid droplet (ft/s or m/s)
- _K_ = Empirical proportionality constant (Souders-Brown coefficient, ft/s or m/s)
- ρ_L_ = Density of the liquid phase (lb/ft³ or kg/m³)
- ρ_V_ = Density of the vapor phase (lb/ft³ or kg/m³)

The vapor velocity inside the drum (_U_ _V_) must be strictly less than _U_ _T_ to ensure the droplet drops out of the vapor phase. Often, designers will size the drum such that:

_U_ _V_=(0.75 to 0.85)×_U_ _T_

## 2\. Establishing Target Droplet Sizes

Before determining the _K_-factor, an engineer must establish the target liquid droplet diameter to be separated. This is highly dependent on the service application and fluid physical properties (such as liquid surface tension and viscosity):

- **General Process Separators (No internals):** Designed to capture droplets of **300 to 500 microns**.
- **Compressor Suction Drums:** Must capture droplets down to **150 to 200 microns** to avoid catastrophic liquid impingement on high-speed impeller blades (e.g., [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) \- MVR systems).
- **Flare Knockout Drums:** Typically sized for droplets ranging from **300 to 600 microns**, ensuring any liquid expelled to the flare stack burns completely before hitting the ground (preventing "flaming rain").
- **Separators with Demister Pads (Mesh):** Designed to coalesce and capture micro-droplets in the **10 to 15 micron** range.

## 3\. The Souders-Brown _K_-Factor: Rules of Thumb

The empirical constant _K_ is heavily influenced by the drum's internals, operating pressure, and fluid properties. Selecting the correct _K_-factor is one of the most critical steps in sizing a knockout drum.

### 3.1 Un-internals (Empty) Drums

For drums without mist eliminators (such as flare KO drums or heavily fouling services), _K_ values are generally calculated based on Stokes’ or Newton's law depending on the droplet Reynolds number. However, standard industry rules of thumb provide conservative starting points:

- **Vertical Drums:** _K_ ≈0.15 to 0.20 ft/s (0.045 to 0.06 m/s)
- **Horizontal Drums:** _K_ ≈0.20 to 0.25 ft/s (0.06 to 0.076 m/s)

### 3.2 Drums with Wire Mesh Demisters

When a wire mesh pad is installed at the vapor exit, it acts as an impingement coalescer. Tiny droplets strike the wire mesh, coalesce into larger droplets, and subsequently drip down counter-current to the vapor flow.

- **Standard Rule of Thumb for Mesh Pads:** _K_ =0.35 ft/s (0.107 m/s)
- _Correction for Pressure:_ The standard _K_ =0.35 applies at atmospheric conditions up to about 100 psig. For higher pressures, vapor density increases, increasing drag on the coalesced droplets. Consequently, _K_ decreases linearly:

  - At 300 psig, _K_ ≈0.30 ft/s
  - At 800 psig, _K_ ≈0.25 ft/s

- _Correction for Vacuum:_ For vacuum services, _K_ may be increased slightly (e.g., 0.40 ft/s), but extreme caution is required to prevent velocity re-entrainment of the liquid off the pad.

### 3.3 Advanced Internals: Vane Packs (Chevron Separators)

When dealing with highly viscous liquids, heavy crude oils, or liquids prone to fouling (e.g., monomers prone to polymerization, heavy waxes), wire mesh demisters will plug rapidly. This leads to massive pressure drops and eventual physical tearing of the mesh pad. In such aggressive environments, **vane packs (chevron separators)** are utilized.

- **Vane Pack K-Factor:** Typically ranges from **0.40 to 0.50 ft/s**.
- **Advantages:** Lower pressure drop, highly resistant to fouling, capable of handling exceptionally high liquid loads without flooding.
- **Disadvantages:** Less efficient at capturing micro-droplets (usually only captures droplets > 20-30 microns) compared to mesh pads (10 microns).

## 4\. Selecting Vessel Orientation: Vertical vs. Horizontal

One of the first CAPEX and OPEX decisions an EPC consultant makes is choosing the drum orientation. There is no one-size-fits-all solution; the choice depends heavily on process parameters.

**Choose a Vertical Knockout Drum When:**

- The vapor-to-liquid volumetric ratio is exceedingly high (e.g., > 95% vapor).
- Plot space (footprint) is severely constrained within the battery limits (ISBL).
- The separated liquid contains solids or heavy slurries (gravity assists in draining via a single bottom nozzle).
- Compressor suction applications where liquid hold-up is minimal but sudden vapor surges are possible.

**Choose a Horizontal Knockout Drum When:**

- Large liquid handling volumes or significant liquid residence/surge times are required to maintain pump operability.
- The pipeline stream contains massive slugs of liquid (e.g., pipeline receiving terminals, slug catchers).
- Overhead clearance (headroom) is restricted.
- The separated liquid involves multi-phase separation (e.g., oil, water, and gas—a 3-phase separator).

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Sizing%20Vapor-Liquid%20Knockout%20Drums%3A%20Rules%20of%20Thumb) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Sizing%20Vapor-Liquid%20Knockout%20Drums%3A%20Rules%20of%20Thumb.)

## 5\. Step-by-Step Sizing of a Vertical Knockout Drum

### Step 5.1: Calculate Minimum Cross-Sectional Area

First, calculate the actual volumetric flow rate of the vapor (_Q_ _V_ in ft³/s or m³/s) at actual operating temperature and pressure.
Using the calculated terminal velocity (_U_ _T_), determine the design vapor velocity (_U_ _V_=0.85×_U_ _T_).
The required minimum cross-sectional area (_A_ _m_ _i_ _n_) is:
_A_ _m_ _i_ _n_=_Q_ _V__U_ _V_

From _A_ _m_ _i_ _n_, calculate the minimum internal vessel diameter (_D_ _m_ _i_ _n_):
_D_ _m_ _i_ _n_=√4×_A_ _m_ _i_ _n_π _Rule of Thumb:_ Always round up _D_ _m_ _i_ _n_ to the nearest standard pipe size or standard vessel head increment (e.g., 6-inch or 150 mm increments) to lower manufacturing costs (CAPEX).

### Step 5.2: Establish Liquid Hold-up and Surge Volumes

A KO drum is not just a vapor conduit; it serves as a critical liquid reservoir. Process control engineers require specific residence times to actuate control valves, pumps, and safety interlocks (High-High and Low-Low level alarms).

- **Hold-up Time:** Time between Normal Liquid Level (NLL) and Low Liquid Level (LLL). Usually **2 to 5 minutes** to provide steady suction head (NPSH) to a bottom pump.
- **Surge Time:** Time between High Liquid Level (HLL) and NLL. Usually **2 to 5 minutes** to absorb process upsets or feed variations.
- **High-High Level (HHLL):** When an alarm triggers, operators usually have **1 to 2 minutes** of liquid accumulation time to respond before the plant trips or liquid carries over into the overhead vapor stream.

### Step 5.3: Determine Vessel Height and Disengagement Spaces

The total tangent-to-tangent (T/T) height of a vertical drum is the sum of several distinct geometrical zones:

1. **Bottom Tangent to LLL:** Usually a minimum of 6 to 12 inches (150-300 mm) to prevent pump cavitation.
2. **LLL to HLL (Working Volume):** Calculated based on the required liquid hold-up and surge times derived in Step 5.2.
3. **HLL to Feed Inlet Nozzle:** Minimum 12 inches (300 mm) or 0.5× _D_ (whichever is greater).
4. **Inlet Nozzle to Top Vapor Exit (or Demister):** This is the primary vapor disengagement space. _Rule of Thumb:_ Minimum of 0.5× _D_ or 36 inches (900 mm), whichever is greater. If a demister is used, leave an additional 12 inches (300 mm) above the pad before the exit nozzle to ensure uniform vapor distribution across the pad.

**L/D Ratio Check:** The final geometry should yield a Length-to-Diameter (_L_/ _D_) ratio between **2.5 and 4.0** to ensure optimal steel utilization and structural integrity against wind loads.

## 6\. Step-by-Step Sizing of a Horizontal Knockout Drum

Horizontal sizing is slightly more iterative because both the vapor velocity profile and the liquid inventory share the same circular cross-section. The available area for vapor flow is entirely dependent on the instantaneous liquid level.

### Step 6.1: Estimate Vessel Diameter Based on Liquid Volume

Horizontal vessels are typically designed to operate between **20% and 50% liquid full** by cross-sectional area.
Determine the total liquid volume required (_V_ _l_ _i_ _q_) using hold-up and surge times (typically 5-10 minutes total).
Assume an _L_/ _D_ ratio (typically **3.0 to 5.0** for horizontal drums).
Using the volume of a cylinder, iteratively solve for the diameter _D_:
_V_ _t_ _o_ _t_ _a_ _l_=_V_ _l_ _i_ _q_Fraction Full=π×_D_ 2× _L_4

### Step 6.2: Calculate Vapor Velocity and Droplet Settling Time

Once _D_ and _L_ are assumed, calculate the cross-sectional area available for the vapor (_A_ _V_).
Determine actual vapor velocity moving horizontally through the drum: _U_ _H_=_Q_ _V__A_ _V_.
For the droplet to successfully settle out, it must fall from the highest point in the vapor space to the liquid interface before it is carried out horizontally through the exit nozzle.

- **Settling Time (_t_ _S_):** _t_ _S_=_h_ _V__U_ _T_ (where _h_ _V_ is the maximum height of the vapor space).
- **Residence Time (_t_ _R_):** _t_ _R_=_L__U_ _H_.

_Rule of Thumb for Horizontal Drums:_ Separation is guaranteed if **_t_ _R_>1.2×_t_ _S_**. If this condition fails, you must increase the vessel length _L_ or diameter _D_ to lower the horizontal vapor velocity.

### 6.3 Adapting to 3-Phase Separation (Gas, Oil, Water)

In upstream petroleum facilities and produced water treatment, horizontal drums are frequently engineered as 3-phase separators. Here, the liquid hold-up section must accommodate the settling out of the heavy liquid phase (water) from the light liquid phase (oil).

- **Rule of Thumb for Liquid-Liquid Separation:** The settling time for water droplets out of the oil phase (and oil out of water) is calculated using Stokes' Law (since liquid-liquid systems feature much lower density differences than vapor-liquid). Typical residence times range from **10 to 30 minutes**, drastically increasing the required vessel length and diameter compared to standard 2-phase separators.
- **Internal Weirs:** An overflow weir plate is installed near the exit. The light liquid spills over the weir into a separate compartment for pump-out, while the heavy phase is drained from the bottom upstream of the weir.

## 7\. Nozzle Sizing, Inlet Devices, and Internals

### 7.1 Inlet Devices: Managing Momentum

The kinetic energy (momentum) of the two-phase feed stream dictates the mechanical wear and turbulence inside the drum. The inlet momentum parameter is defined as:
_P_ _M_=ρ_m_ _i_ _x_×_V_ 2_i_ _n_
Where ρ_m_ _i_ _x_ is the mixed-phase density (kg/m³) and _V_ _i_ _n_ is the inlet nozzle velocity (m/s).

- If **_P_ _M_<1,500 kg/(m·s²):** No internal feed device is required. An open nozzle flush with the vessel wall is sufficient.
- If **1,500<_P_ _M_<3,000 kg/(m·s²):** A simple half-open pipe (baffle) directing flow downward is recommended to prevent liquid droplets from bypassing directly to the overhead vapor nozzle.
- If **_P_ _M_>3,000 kg/(m·s²):** A specialized inlet device, such as a tangential inlet (cyclonic feed), vanned distributor, or a Schoepentoeter, must be installed to safely dissipate energy and prevent shattering liquid droplets into a fine, un-catchable mist.

### 7.2 Nozzle Sizing Considerations

The pressure drop across the inlet and outlet nozzles directly impacts the thermodynamic state of the process fluid.

- **Vapor Outlet Nozzle:** Size for a maximum velocity of 60 to 80 ft/s (18-24 m/s) depending on line size, targeting a pressure drop Δ _P_ <1.0 psi. Excessive velocity can sheer liquid off the demister pad.
- **Liquid Outlet Nozzle:** Size to keep liquid velocities below 3 to 4 ft/s (0.9-1.2 m/s) to prevent vortex formation. If a vortex forms, vapor will be sucked down into the bottom liquid pump, causing severe cavitation and mechanical seal failure. _Rule of Thumb:_ Always include a cross-baffle vortex breaker on the liquid exit nozzle.

## 8\. Real-World B2B Applications and Scenarios

### Scenario 1: MVR Compressor Suction in ZLD Systems

In Zero Liquid Discharge (ZLD) plants utilizing [Multi-Effect Evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator) (MEE) or Agitated Thin Film Dryers (ATFD), Mechanical Vapor Recompression (MVR) relies on high-speed rotary compressors to upgrade low-pressure steam. Water droplets entering the compressor casing can cause pitting, massive dynamic imbalance, and catastrophic impeller failure.

- **Engineering Strategy:** The KO drum upstream of the MVR must be sized highly conservatively. Plant engineers will typically employ a vertical drum with a high-efficiency mesh demister or a chevron vane pack. The vessel is operated with a design vapor velocity (_U_ _V_) limited to just 60-70% of the calculated _U_ _T_. The L/D ratio may be pushed to 4.0 to maximize vertical disengagement space, ensuring that even under sudden process surges, no liquid can bridge the gap to the compressor suction.

### Scenario 2: Flare Header Knockout Drums

A flare header network collects emergency relief valve discharges from across an entire petrochemical refinery. This stream is uniquely challenging: it is characterized by highly unpredictable flow rates, flashing two-phase liquids, variable densities, and an absolute lack of internal maintenance access.

- **Engineering Strategy:** Horizontal KO drums are universally preferred due to the massive liquid surge capacities required during a plant-wide power failure or blowout. Demister pads are **strictly forbidden** in flare drums. In an emergency, a fouled or plugged demister pad would create catastrophic back-pressure on the relief network, potentially bursting upstream equipment. Consequently, the drum must be massive—relying purely on gravity settling (using an ultra-low _K_-factor) and maintaining high _L_/ _D_ ratios (up to 5.0) to ensure safe flaring without flaming liquid fallout.

## 9\. Conclusion

Sizing a vapor-liquid knockout drum is not an exercise in abstract theory; it is a critical safety and operational mandate. While the Souders-Brown equation provides the mathematical scaffolding, the successful design of these vessels relies heavily on seasoned engineering judgment. Designers must balance CAPEX considerations—such as vessel footprint, shell thickness, and metallurgical costs—against OPEX realities like pressure drop, maintenance access, and rotating equipment reliability.

By adhering to the established rules of thumb for _K_-factors, liquid hold-up residence times, momentum criteria, and internal device selection, EPC consultants and process engineers can ensure that their separation infrastructure performs optimally under both steady-state operations and severe process upsets.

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

[Vapour-liquid separator sizingSouders-Brown sizing of knockout drums and evaporator vapour separators: diameter, height and velocity check.](https://semcogroups.com/tools/vapor-liquid-separator-sizing)

## Related Engineering Articles

- [How Chemical Plants Can Cut Groundwater Use 20% (CGWA Rules)](https://semcogroups.com/blog/reduce-groundwater-use-process-plants-cgwa)
- [Sizing Liquid Ring Vacuum Pumps for Wet Process Gases](https://semcogroups.com/blog/sizing-liquid-ring-vacuum-pumps-wet-process-gases)
- [Liquid Detergent and Shampoo Plant Design: Sizing and Layout](https://semcogroups.com/blog/liquid-detergent-shampoo-plant-design-guide)
- [Stainless Steel 316L vs. Duplex 2205 for MEE & ZLD Evaporators](https://semcogroups.com/blog/stainless-steel-316l-vs-duplex-2205-for-mee)

[Original page](https://semcogroups.com/blog/sizing-vapor-liquid-knockout-drums-rules-of-thumb)
