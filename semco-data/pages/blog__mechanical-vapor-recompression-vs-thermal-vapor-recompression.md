[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Mechanical Vapor Recompression (MVR) vs. Thermal Vapor Recompression (TVR) Evaporators: Technical Buyer's Engineering Comparison Guide

Updated 13 November 202617 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

MVR uses an electric compressor to recycle vapour and needs almost no steam; TVR uses a steam ejector and still consumes motive steam. MVR usually has the lowest running cost but the highest price; TVR is cheaper and simpler. The deciding numbers are your steam cost, your power tariff, annual running hours and the liquid's boiling point rise.

SEMCO designs and builds this

[MVR Evaporator manufacturer in Pune, India](https://semcogroups.com/process/equipment/mvr-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View MVR Evaporator](https://semcogroups.com/process/equipment/mvr-evaporator)

Multiple effect evaporator leaflet

MEE, TVR, MVR and hybrid compared: steam use, power use and where each fits.Planning a purchase? [Answer the design questions online](https://semcogroups.com/questionnaire/mee).

Download PDF

## Multiple effect evaporator leaflet

PDF, 4 pages

Email

Phone or WhatsApp (optional)

Company (optional)

Website

Download now

By downloading, you agree that SEMCO may use these details to contact you about your enquiry. You can ask us to stop or delete them at any time. [Privacy notice](https://semcogroups.com/privacy)

In this article

1. [Process Overview & Fundamental Operating Principles](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#process-overview-fundamental-operating-principles)
2. [Design Code Standards & Mechanical Design Standards](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#design-code-standards-mechanical-design-standards)
3. [Sizing Equations & Thermodynamic / Mass Balance Logic](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#sizing-equations-thermodynamic-mass-balance-logic)
4. [Deep Technical Comparison](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#deep-technical-comparison)
5. [Metallurgy & Material Selection Standards](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#metallurgy-material-selection-standards)
6. [Comprehensive Selection Matrix & Comparative Table](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#comprehensive-selection-matrix-comparative-table)
7. [Real-World Engineering Case Study & Financial Payback Model](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#real-world-engineering-case-study-financial-payback-model)
8. [Conclusion & Engineering Selection Best Practices](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#conclusion-engineering-selection-best-practices)
9. [Frequently asked questions](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression#faq)

> **Executive Summary:** Selecting between [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) and Thermal Vapor Recompression (TVR) evaporators dictates a chemical plant's long-term utility footprint, capital expenditures (CAPEX), and operational flexibility. While both technologies capture and upgrade secondary vapor boiled off from process liquids to reuse its latent heat of vaporization (λ), they rely on fundamentally distinct energy inputs—electrical work driving mechanical compression versus thermodynamic entrainment powered by high-pressure boiler steam. This guide presents an exhaustive engineering comparison of thermodynamic efficiencies, aerodynamic/fluid dynamic limits, boiler infrastructure requirements, turndown physics, metallurgical specs, and total cost of ownership (TCO) payback calculations.

* * *

## 1\. Process Overview & Fundamental Operating Principles

In industrial concentration and [Zero Liquid Discharge (ZLD)](https://semcogroups.com/process/equipment/multi-effect-evaporator) systems, thermal evaporation is inherently energy-intensive. Untreated evaporation requires approximately 2,260 kJ of energy to vaporize 1 kg of water at standard atmospheric pressure. To minimize external utility consumption, process engineers employ vapor recompression to elevate the pressure and saturation temperature of the generated secondary vapor (_V_ _s_ _e_ _c_), recycling it as the heating medium in the evaporator calandria.

```
MVR Cycle:
Secondary Vapor (Ps, Ts) ---> Centrifugal Compressor (Elec Power Wc) ---> Upgraded Steam (Pd, Tsat) ---> Shell Side Calandria

TVR Cycle:
High-Pressure Motive Steam (Pm) + Secondary Vapor (Ps) ---> Venturi Steam Ejector ---> Mixed Steam (Pd, Tsat) ---> Shell Side Calandria
```

### Mechanical Vapor Recompression (MVR)

In an **[MVR Evaporator](https://semcogroups.com/process/equipment/mvr-evaporator)**, 100% of the secondary vapor generated in the vapor-liquid separator is routed into a mechanically driven compressor (high-pressure centrifugal fan, turbo-compressor, or positive displacement Roots blower). The compressor performs mechanical work (_W_ _c_), boosting the vapor's pressure (Δ _P_) and saturation temperature (Δ_T_ _s_ _a_ _t_). This compressed vapor is redirected into the shell side of the primary heat exchanger ( [calandria](https://semcogroups.com/process/equipment/falling-film-evaporator)), where it condenses, imparting its latent heat to the incoming feed solution.

Except for a minor electrical load to run pumps and control systems, an MVR evaporator requires **no continuous external boiler steam** during steady-state operation.

### Thermal Vapor Recompression (TVR)

In a **TVR Evaporator**, secondary vapor recompression is accomplished without moving mechanical parts. A **Steam Jet Vapor Recompressor (SJVR)**—commonly known as a thermo-compressor or steam ejector—uses high-pressure motive steam (_P_ _m_≥6 to 16 bar(g)) supplied by an external boiler.

The high-pressure motive steam expands through a converging-diverging supersonic nozzle, converting potential pressure energy into kinetic energy at supersonic velocities (Mach 2 to Mach 4). This ultra-high-velocity jet creates a low-pressure zone in the suction chamber, entraining a fraction of the secondary vapor (_V_ _s_ _e_ _c_) boiled off from the evaporator. The combined motive and suction streams enter a mixing diffuser, where kinetic energy is converted back into static pressure (_P_ _d_). The resulting intermediate-pressure steam discharge feeds the first effect of a [Multi-Effect Evaporator (MEE)](https://semcogroups.com/process/equipment/multi-effect-evaporator).

> \[!NOTE\]
> **Key Operational Difference**
>
> - **MVR:** Upgrades **100%** of evaporated vapor using **electrical energy**.
> - **TVR:** Upgrades a **fraction (30%−60%)** of evaporated vapor using **high-pressure thermal steam energy**, requiring remaining effects or condensers to handle the excess vapor load.

* * *

## 2\. Design Code Standards & Mechanical Design Standards

Both MVR and TVR systems require strict compliance with international mechanical design and safety standards to guarantee long-term integrity under continuous thermal cycling, deep vacuum, and aggressive chemical environments.

| Standard / Code | Scope & Application in MVR / TVR Systems |
| --- | --- |
| **ASME Section VIII, Div. 1 & 2** | Governs [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) design, minimum shell thickness, allowable stress values, and reinforcement of openings for calandrias, vapor separators, flash tanks, and ejector mixing chambers. |
| **TEMA (Class R, C, B)** | Specifies mechanical standards for shell-and-tube heat exchangers, including tube-to-tubesheet joint details, baffle tolerances, tube pitch layout, and impingement protection against high-velocity vapor erosion. |
| **API 617 / API 672** | Mandates design criteria for centrifugal vapor compressors and turbo-compressors used in MVR service, covering dynamic balancing, shaft seal integrity, vibration limits, and lubrication systems. |
| **API 650 & API 2000** | Applicable to atmospheric condensate [storage tanks](https://semcogroups.com/process/equipment/storage-tank), chemical dosing feed tanks, and emergency overpressure/vacuum relief venting systems. |
| **HEI Standards** | Heat Exchange Institute standards governing steam jet vacuum ejectors, jet compressors, shell-and-tube surface condensers, and non-condensable gas (NCG) venting system metrics. |

* * *

## 3\. Sizing Equations & Thermodynamic / Mass Balance Logic

### 3.1 Mass Balance Logic

For an evaporator processing a feed rate _F_ (kg/hr) with initial solute concentration _x_ _f_ (mass fraction) to produce a concentrate _C_ (kg/hr) with concentration _x_ _c_, the required total evaporation rate _E_ (kg/hr) is:

_E_ = _F_ ×(1−_x_ _f__x_ _c_)

The overall mass balance across the evaporation train is:

_F_ = _C_ + _E_

### 3.2 MVR Compression Thermodynamics & Specific Work

The specific compression work (_W_ _c_, kJ/kg) required to elevate secondary vapor from suction pressure _P_ 1 (temperature _T_ 1) to discharge pressure _P_ 2 is modeled via the isentropic compression equation adjusted for compressor isentropic efficiency (η_i_ _s_):

_W_ _c_=_h_ 2, _i_ _s_−_h_ 1η_i_ _s_=_C_ _p__T_ 1η_i_ _s_\[(_P_ 2_P_ 1)γ−1γ−1\]

Where:

- _C_ _p_ = Specific heat ratio of steam at constant pressure (≈2.01 kJ/kg·K)
- γ = Isentropic expansion exponent (_C_ _p_/_C_ _v_≈1.32 for superheated steam)
- η_i_ _s_ = Compressor isentropic efficiency (0.75−0.85 for modern centrifugal compressors)

The overall Temperature Lift (Δ_T_ _t_ _o_ _t_ _a_ _l_) that the compressor must overcome includes heat transfer driving force (Δ_T_ _H_ _T_), Boiling Point Elevation (_B_ _P_ _E_), and system pressure losses (Δ_T_ _l_ _o_ _s_ _s_):

Δ_T_ _t_ _o_ _t_ _a_ _l_=Δ_T_ _H_ _T_+ _B_ _P_ _E_ +Δ_T_ _l_ _o_ _s_ _s_

The **Coefficient of Performance (_C_ _O_ _P_ _M_ _V_ _R_)** defines the thermal energy delivered to the process per unit of electrical power consumed:

_C_ _O_ _P_ _M_ _V_ _R_=_Q_ _e_ _v_ _a_ _p__W_ _e_ _l_ _e_ _c_=_E_·λ_E_·_W_ _c_η_m_ _e_ _c_ _h_·η_m_ _o_ _t_ _o_ _r_=λ·η_i_ _s_·η_m_ _e_ _c_ _h_·η_m_ _o_ _t_ _o_ _r__W_ _c_, _i_ _s_

For a standard water evaporator operating with Δ_T_ _t_ _o_ _t_ _a_ _l_=6°C to 8°C, _C_ _O_ _P_ _M_ _V_ _R_ typically ranges from **15 to 35**, explaining MVR's remarkable electrical economy.

### 3.3 TVR Steam Ejector Entrainment & Thermodynamic Logic

The performance of a TVR steam jet ejector is quantified by the **Entrainment Ratio (_R_ _m_)**, defined as the mass of high-pressure motive steam (_m_ _m_) required per unit mass of suction secondary vapor entrained (_m_ _s_):

_R_ _m_=_m_ _m__m_ _s_

The total steam discharged to the first effect calandria (_m_ _d_) is:

_m_ _d_=_m_ _m_+_m_ _s_=_m_ _s_·(1+_R_ _m_)

Energy conservation across the steam ejector mixing chamber dictates:

_m_ _m_·_h_ _m_+_m_ _s_·_h_ _s_=(_m_ _m_+_m_ _s_)·_h_ _d_+_Q_ _l_ _o_ _s_ _s_

Where _h_ _m_, _h_ _s_, and _h_ _d_ represent the specific enthalpies of motive steam, suction vapor, and discharge steam, respectively.

Because supersonic expansion through a nozzle incurs momentum and friction losses, the overall thermodynamic efficiency of a steam jet ejector (η_e_ _j_ _e_ _c_ _t_ _o_ _r_) is relatively low:

η_e_ _j_ _e_ _c_ _t_ _o_ _r_=η_n_ _o_ _z_ _z_ _l_ _e_×η_m_ _i_ _x_ _i_ _n_ _g_×η_d_ _i_ _f_ _f_ _u_ _s_ _e_ _r_≈0.15 to 0.30

```
                       TVR Steam Ejector Geometry
                 _______________________________________
  Motive Steam  |  ___                                 |
  (Pm, Hm) ---> | |   \___  Nozzle                      |
                |_|___/   |                             |---> Discharge Steam
  Suction Vapor  |        |____     Diffuser Throat     |     (Pd, Hd)
  (Ps, Hs) ---> |         |____|======================__|
                |_______________________________________|
```

* * *

## 4\. Deep Technical Comparison

### 4.1 Steam Ejector Entrainment Efficiency vs. Centrifugal Compressor Compression Ratio

| Performance Vector | Centrifugal Vapor Compressor (MVR) | Steam Jet Vapor Recompressor / TVR Ejector |
| --- | --- | --- |
| **Isentropic / Entrainment Efficiency** | High (η_i_ _s_=75%−85%) | Low (η_e_ _j_ _e_ _c_ _t_ _o_ _r_=15%−30%) |
| **Pressure Compression Ratio (Π=_P_ _d_/_P_ _s_)** | Single stage: 1.2−2.2; Multi-stage: Up to 4.5 | Single stage: 1.3−2.5 |
| **Maximum Equivalent Temperature Lift (Δ_T_ _l_ _i_ _f_ _t_)** | 6°C−12°C per fan stage; up to 24°C with multi-stage centrifugal compressors | 8°C−20°C depending on motive pressure ratio (_P_ _m_/_P_ _s_) |
| **Vapor Volume Handling Capacity** | Extremely high volumetric flows (1,000 to >250,000 m3/hr) via large diameter impellers | Moderate volumetric flows; limited by physical ejector throat dimensions and supersonic shockwave boundaries |
| **Fluid Dynamic Stability** | Stable operating envelope between surge line and choke line; managed dynamically via Variable Inlet Guide Vanes (IGV) or VFDs | Fixed geometry venturi; unstable if suction or discharge pressures deviate >5%−10% from design point |

> \[!IMPORTANT\]
> **Aerodynamic Compression vs. Shockwave Mixing**
> Centrifugal compressors transfer mechanical energy directly into kinetic energy via continuous high-speed rotation (3,000−18,000 RPM), converting velocity into static pressure in a stationary vaned diffuser with minimal friction loss. In contrast, TVR ejectors rely on turbulent momentum transfer between supersonic motive steam and stationary/low-velocity suction vapor. This inherently causes significant irreversible entropy generation (Δ_S_ _g_ _e_ _n_≫0), capping thermal entrainment efficiency.

```
                      MVR Centrifugal Compressor Map
  Discharge
  Pressure (Pd)  ^         / Surge Line
                 |        /   .----------------------- Operating Point
                 |       /   /
                 |      /   /       Speed N3 (100%)
                 |     /   /     .-'
                 |    /   /   .-'   Speed N2 (90%)
                 |   /   / .-'
                 |  /  .-'          Speed N1 (80%)
                 | /.-'       Choke Line
                 +----------------------------------> Volumetric Flow (Q)
```

* * *

### 4.2 Utility Cost Comparison (Electricity vs. Live Steam)

The decision between MVR and TVR hinges on local utility economics: the cost of grid electricity ($/kWh) versus the cost of boiler fuel / live steam ($/metric ton).

```
Energy Input Mechanism Comparison:

MVR:  1 Metric Ton Evaporation  ==>  15 - 25 kWh Electrical Work
TVR:  1 Metric Ton Evaporation  ==>  0.25 - 0.40 Tons Motive Steam (in 2/3-Effect Systems)
```

#### Specific Energy Consumption (SEC) Benchmark

- **MVR Evaporator:** 15 to 25 kWh of electrical energy per metric ton (1,000 kg) of water evaporated.
- **TVR + 3-Effect [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator):** 0.25 to 0.32 metric tons of live steam + 4 to 8 kWh electrical auxiliary power per metric ton of water evaporated.
- **Straight 3-Effect MEE (without TVR):** 0.38 to 0.45 metric tons of live steam per metric ton of water evaporated.

#### Comparative Utility Cost Formula

To evaluate direct operational expenditure (_O_ _P_ _E_ _X_ _u_ _t_ _i_ _l_ _i_ _t_ _y_) per metric ton of water evaporated:

_O_ _P_ _E_ _X_ _M_ _V_ _R_=( _S_ _E_ _C_ _e_ _l_ _e_ _c_, _M_ _V_ _R_×_C_ _e_ _l_ _e_ _c_)

_O_ _P_ _E_ _X_ _T_ _V_ _R_=( _S_ _E_ _C_ _s_ _t_ _e_ _a_ _m_, _T_ _V_ _R_×_C_ _s_ _t_ _e_ _a_ _m_)+( _S_ _E_ _C_ _e_ _l_ _e_ _c_, _a_ _u_ _x_ _i_ _l_ _i_ _a_ _r_ _y_×_C_ _e_ _l_ _e_ _c_)

Where:

- _S_ _E_ _C_ _e_ _l_ _e_ _c_, _M_ _V_ _R_ = MVR Compressor + Pump Electrical Consumption (≈20 kWh/ton)
- _C_ _e_ _l_ _e_ _c_ = Electricity Tariff ($/kWh)
- _S_ _E_ _C_ _s_ _t_ _e_ _a_ _m_, _T_ _V_ _R_ = Motive Steam Consumption (≈0.28 tons steam/ton evap)
- _C_ _s_ _t_ _e_ _a_ _m_ = Fully Burdened Cost of Steam ($/ton steam)

> \[!TIP\]
> **The Economic Tipping Point**
> MVR is economically superior whenever the cost ratio of electricity ($/kWh) to live steam ($/ton) satisfies:
>
> _C_ _e_ _l_ _e_ _c_($/ _k_ _W_ _h_)_C_ _s_ _t_ _e_ _a_ _m_($/ _t_ _o_ _n_)<_S_ _E_ _C_ _s_ _t_ _e_ _a_ _m_, _T_ _V_ _R_− _S_ _E_ _C_ _e_ _l_ _e_ _c_, _a_ _u_ _x_ _i_ _l_ _i_ _a_ _r_ _y__S_ _E_ _C_ _e_ _l_ _e_ _c_, _M_ _V_ _R_≈0.28−0.0520≈0.0115
>
> For example, if steam costs **$30/ton**, MVR remains cheaper to operate as long as electricity is below **$0.34/kWh**. In most industrial regions with industrial electricity at $0.07–$0.12/kWh, MVR achieves **60% to 80% savings in utility OPEX** compared to TVR.

* * *

### 4.3 Boiler Installation Requirements & Utility Infrastructure

```
                      Utility Footprint Comparison

  [ MVR System ]                                [ TVR System ]
  +--------------------------+                  +--------------------------+
  | - Electrical Substation  |                  | - High-Pressure Boiler   |
  | - VFD Panels             |                  | - Fuel Storage & Lines   |
  | - Small Startup Heater   |                  | - Water Treatment / RO   |
  |   (Zero Heavy Steam Plant)|                 | - Deaerator & Blowdown   |
  +--------------------------+                  | - ASME Certified Operator|
                                                +--------------------------+
```

Evaluating an evaporation platform requires analyzing off-site balance of plant (BOP) infrastructure:

#### 1\. Boiler Capacity & Rating

- **MVR Evaporator:** Eliminates the need for a dedicated high-pressure steam boiler plant. Steady-state evaporation requires **zero boiler steam**. Standard installations only require a small low-pressure start-up steam generator or electric immersion heater (5%−10% of nominal thermal capacity) for initial pull-up to operating temperature (80°C−100°C).
- **TVR Evaporator:** Requires continuous supply of high-pressure dry saturated steam (6.0 to 16.0 bar(g)). A 25 ton/hr TVR evaporator requires a dedicated **7 to 9 ton/hr steam boiler**.

#### 2\. Boiler Auxiliary Infrastructure & Water Treatment

- **MVR:** Requires no boiler feedwater conditioning, deaerators, chemical oxygen scavengers, or continuous boiler blowdown heat recovery systems.
- **TVR:** Demands extensive raw water pre-treatment (demineralization or reverse osmosis), thermal deaeration to remove dissolved _O_ 2/ _C_ _O_ 2, chemical [dosing systems](https://semcogroups.com/process/equipment/dosing-system) (amine/phosphate), continuous blowdown disposal, and high-pressure steam distribution headers with pressure-reducing valves (PRVs) and steam traps.

#### 3\. Regulatory Compliance & Staffing

- **MVR:** Operates as an electrically driven mechanical package, requiring standard industrial electrician maintenance. No licensed boiler engineers or certified stationary operators are legally required in most jurisdictions.
- **TVR:** High-pressure steam boilers trigger strict local statutory regulations (e.g., ASME Boiler Code, IBR certification in India, OSHA/NBBI inspections in the US), requiring 24/7 coverage by certified boiler operators and annual hydro-testing shutdowns.

* * *

### 4.4 Turndown Capabilities & Part-Load Process Dynamics

Process plants frequently operate under part-load conditions due to seasonal production shifts, upstream bottlenecking, or cleaning cycles.

```
                  Turndown Response & Operational Flexibility

  Capacity (%)
   110% |============= MVR (VFD Controlled) =============|
   100% |------------- TVR (Optimal Point) -------------|
    75% |============= MVR (Stable) =====|--- TVR Stalls (Shockwave Collapse)
    50% |============= MVR (HGB Active) ==|
        +-------------------------------------------------> Time / Load Shifting
```

#### MVR Turndown Dynamics (50% to 110% Nominal Load)

- **Control Mechanism:** Variable Frequency Drives (VFD) seamlessly adjust compressor rotational speed (_R_ _P_ _M_), modulating vapor throughput while keeping the compressor within its stable aerodynamic operating map.
- **Surge Prevention:** During deep turndown (<60%), an automated **Hot Gas Bypass (HGB)** loop opens, recirculating a small fraction of compressed discharge vapor back to the suction line via a de-superheating spray nozzle. This maintains volumetric flow above the surge limit line without tripping the compressor.
- **Turndown Efficiency:** Turndown electrical power consumption scales near-cubically with motor speed (Power∝ _R_ _P_ _M_ 3) per fan affinity laws, achieving remarkable part-load efficiency.

#### TVR Turndown Dynamics (75% to 105% Nominal Load)

- **Control Mechanism:** TVR steam ejectors rely on fixed internal venturi nozzle geometry. Speed adjustment is impossible. Modulating capacity requires reducing motive steam pressure (_P_ _m_) via a control valve.
- **Ejector Instability & Stalling:** Reducing motive steam pressure below design limits lowers the velocity of the steam jet emerging from the nozzle below Mach 1. The supersonic shockwave inside the diffuser throat collapses.
- **Consequences of Stalling:** Ejector stalling causes immediate loss of suction entrainment. The evaporator loses vacuum, secondary vapor backs up into the separator, shell-side pressure spikes, and evaporation halts.

> \[!WARNING\]
> **Variable-Spindle TVR Ejectors**
> While variable-geometry TVR ejectors equipped with internal pneumatic control needles (spindles) can extend turndown to 50%−100%, they introduce mechanical wear, tight alignment tolerances, high maintenance overhead, and significant capital costs.

* * *

MVR evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Mechanical%20Vapor%20Recompression%20(MVR)%20vs.%20Thermal%20Vapor%20Recom) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Mechanical%20Vapor%20Recompression%20(MVR)%20vs.%20Thermal%20Vapor%20Recompression%20(TVR)%20Evapo.)

## 5\. Metallurgy & Material Selection Standards

Both MVR and TVR systems process aggressive industrial effluents, high-chloride brines, organic acids, and scaling salts. Selecting the correct metallurgy for calandria tubes, vapor separators, and compressor/ejector wet components is vital to prevent catastrophic pitting, crevice corrosion, and Stress Corrosion Cracking (SCC).

```
   Metallurgy Selection Matrix by Chloride Concentration & Temperature

   Chloride (ppm)
   100,000 + |------------------------------------ Titanium Gr. 2 / Hastelloy C-276
    25,000 + |--------------------------- Super Duplex 2507
     5,000 + |------------------ Duplex 2205
     1,000 + |--------- SS316L
       200 + |--- SS304L
             +-----------------------------------------------------> Temp (°C)
```

| Alloy Designation | Nominal Chemical Composition | Pitting Resistance Equivalent No. (PREN) | Recommended Process Environment & Limits |
| --- | --- | --- | --- |
| **SS304L (UNS S30403)** | 18% Cr,8% Ni,<0.03% C | ∼18−20 | Clean condensate, demineralized water, low-chloride food/dairy liquids (<200 ppm Cl− at _T_ <80°C). |
| **SS316L (UNS S31603)** | 16% Cr,10% Ni,2% Mo | ∼23−25 | Mild industrial effluent, pharma solvent recovery (<1,000 ppm Cl− at _T_ <80°C). |
| **Duplex 2205 (UNS S32205)** | 22% Cr,5% Ni,3% Mo,0.17% N | ∼34−36 | **Industry Standard for ZLD MVR Calandrias.** High mechanical strength, immunity to SCC (<10,000 ppm Cl− at _T_ <100°C). |
| **Super Duplex 2507 (UNS S32750)** | 25% Cr,7% Ni,4% Mo,0.28% N | ≥42 | High-brine ZLD pre-concentrators, salt crystallizers (<30,000 ppm Cl− at _T_ <110°C). |
| **Hastelloy C-276 (UNS N10276)** | 57% Ni,16% Cr,16% Mo,4% W | ≥68 | Extreme acidic environments (_H_ _C_ _l_,_H_ 2 _S_ _O_ 4), high-temperature organic halide stripping. |
| **Titanium Grade 2 (UNS R50400)** | Commercially Pure Unalloyed Titanium | N/A (Oxide Film Protected) | Saturated sodium chloride brines, bleach, marine effluents. (Note: Unsuitable for dry chlorine or hydrofluoric acid). |
| **Monel 400 (UNS N04400)** | 67% Ni,30% Cu | N/A | Highly alkaline caustic concentration (_N_ _a_ _O_ _H_, _K_ _O_ _H_) at elevated temperatures. |

* * *

## 6\. Comprehensive Selection Matrix & Comparative Table

| Parameter / Feature | Mechanical Vapor Recompression (MVR) | Thermal Vapor Recompression (TVR) |
| --- | --- | --- |
| **Primary Energy Driver** | Electricity (Grid power or solar / captive power) | High-Pressure Steam (Boiler fuel: gas, coal, biomass) |
| **Recompression Mechanism** | Mechanical centrifugal compressor / fan / Roots blower | Supersonic steam jet ejector (no moving parts) |
| **Percentage Vapor Recompressed** | **100%** of generated secondary vapor | **30%−60%** of generated secondary vapor |
| **Specific Steam Consumption** | **0.00 tons/ton** (Steady-state operation) | **0.22−0.35 tons/ton** (In 2 or 3-effect MEE configuration) |
| **Specific Electrical Power** | 15−25 kWh/m3 water evaporated | 4−8 kWh/m3 water evaporated (Pumps only) |
| **Coefficient of Performance (COP)** | 15.0−35.0 (Thermal output / Electrical input) | 1.5−3.5 (Equivalent steam cascade efficiency) |
| **Boiler Infrastructure Needs** | Minimal / None (Small electrical startup heater only) | Large dedicated steam boiler plant + water treatment |
| **Turndown Range** | **50% to 110%** (VFD speed + HGB control) | **75% to 105%** (Fixed nozzle limit) |
| **Footprint Requirements** | **Compact single-effect skid** (High surface area density) | **Large multi-effect footprint** (Multiple vessels + condenser) |
| **Cooling Tower Water Demand** | Low / Zero (Only small oil cooler load) | High (Condenser must reject remaining un-recompressed steam load) |
| **CAPEX (Initial Equipment Cost)** | Higher (1.5×−2.2× due to high-precision compressor) | Lower (1.0× for ejector vessel package) |
| **OPEX (Annual Operating Cost)** | **Extremely Low** (Up to 80% utility bill reduction) | High (Continuous fossil fuel steam consumption) |
| **Simple Capital Payback** | **10 to 18 months** (Depending on steam vs elec tariffs) | Baseline comparison technology |

* * *

## 7\. Real-World Engineering Case Study & Financial Payback Model

### Plant Operating Parameters & Feed Specifications

A chemical processing facility needs to concentrate an industrial wastewater stream before sending it to a ZLD crystallizer:

- **Feed Rate (_F_):** 25,000 kg/hr (25 m3/hr)
- **Initial Feed Solids (_x_ _f_):** 3.0% TDS
- **Target Concentrate Solids (_x_ _c_):** 25.0% TDS
- **Required Evaporation Rate (_E_):** 22,000 kg/hr (22.0 metric tons/hr)
- **Annual Operating Hours:** 8,000 hours/year (24/7 continuous operation)
- **Local Utility Costs:**

  - High-Pressure Steam Cost (_C_ _s_ _t_ _e_ _a_ _m_): **$28.00 / metric ton**
  - Industrial Electricity Cost (_C_ _e_ _l_ _e_ _c_): **$0.09 / kWh**
  - Cooling Water Supply Cost: **$0.04 / m³**

```
                 Evaporation Mass Balance Overview

                 Feed: 25,000 kg/hr (3% TDS)
                         |
                         v
              +---------------------+
              |  EVAPORATOR SKID    | ===> Vapor Evaporated: 22,000 kg/hr
              +---------------------+      (Water Recovered)
                         |
                         v
              Concentrate: 3,000 kg/hr (25% TDS)
```

* * *

### Option A: 3-Effect TVR Evaporator System Architecture

- **Configuration:** 3-Effect [Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) with Steam Jet Thermo-Compressor on Effect 1.
- **Motive Steam Demand:** Motive steam required @ 8.0 bar(g) = 0.28 tons steam per ton water evaporated.
- **Total Motive Steam Flow Rate:** 22.0 tons/hr×0.28=6.16 metric tons steam/hr.
- **Electrical Auxiliary Load:** 135 kW (Circulation pumps, feed pumps, vacuum system, cooling tower fans).
- **Cooling Water Flow Rate:** 320 m3/hr (To reject un-entrained vapor in final surface condenser).

#### Annual Utility OPEX (Option A - TVR)

1. **Motive Steam Cost:** 6.16 tons/hr×8,000 hrs/yr×$28.00/ton=$1,379,840/year
2. **Auxiliary Electricity Cost:** 135 kW×8,000 hrs/yr×$0.09/kWh=$97,200/year
3. **Cooling Water Pumping Cost:** $28,000/year

- **Total Annual OPEX (TVR):** **$1,505,040 / year**

* * *

### Option B: Single-Stage MVR Evaporator System Architecture

- **Configuration:** Single-Effect Falling Film Evaporator integrated with a high-efficiency Centrifugal Vapor Compressor (100% vapor recompressed).
- **Specific Energy Consumption:** 21.5 kWh per metric ton of water evaporated.
- **Compressor Motor Shaft Power:** 22.0 tons/hr×21.5 kWh/ton=473 kW.
- **Pumps & Auxiliary Power:** 45 kW.
- **Total System Power Draw:** 518 kW.
- **Steam Consumption at Steady-State:** **0.00 tons/hr** (Requires $12,000/year in startup steam).
- **Cooling Water Flow Rate:** 15 m3/hr (Compressor lube oil cooling skid only).

#### Annual Utility OPEX (Option B - MVR)

1. **Total Electrical Energy Cost:** 518 kW×8,000 hrs/yr×$0.09/kWh=$372,960/year
2. **Startup Steam Cost:** $12,000/year
3. **Cooling Water Cost:** $2,160/year

- **Total Annual OPEX (MVR):** **$387,120 / year**

* * *

### Financial Payback & Return on Investment (ROI) Summary

```
                      Annual OPEX Comparison ($ USD)
  $1,600,000 +-----------------------------------------------------------+
  $1,400,000 |   [ TVR 3-Effect: $1,505,040/yr ]                          |
  $1,200,000 |                                                           |
  $1,000,000 |                                                           |
    $800,000 |                                                           |
    $600,000 |                                                           |
    $400,000 |                               [ MVR System: $387,120/yr ] |
    $200,000 |                                                           |
          $0 +-----------------------------------------------------------+
                                  Annual Operating Expenditure
```

| Financial / Technical Metric | Option A: 3-Effect TVR Evaporator | Option B: Single-Stage MVR Evaporator | Differential Net Benefit |
| --- | --- | --- | --- |
| **System Capital Cost (CAPEX)** | **$1,250,000** | **$2,350,000** | +$1,100,000 (Higher MVR CAPEX) |
| **Boiler & BOP Infrastructure CAPEX** | **$450,000** (Boiler, deaerator, piping) | **$40,000** (Electrical panel, small heater) | −$410,000 (Boiler savings with MVR) |
| **Total Turnkey Installed CAPEX** | **$1,700,000** | **$2,390,000** | **+$690,000 Net Differential CAPEX** |
| **Annual Operating Expenditure (OPEX)** | **$1,505,040 / year** | **$387,120 / year** | **−$1,117,920/ _y_ _e_ _a_ _r_ Net OPEX Savings** |
| **5-Year Cumulative OPEX** | **$7,525,200** | **$1,935,600** | **$5,589,600 Total Energy Savings** |

#### Simple Payback Period Calculation

Payback Period=Net Installed CAPEX DifferentialAnnual OPEX Savings=$690,000$1,117,920/year= **0.617 Years** **(7.4 Months)**

#### Net Present Value (NPV) & Internal Rate of Return (IRR)

- **10-Year Project NPV (At 8% Discount Rate):** **+$6,812,000**
- **Internal Rate of Return (IRR):** **161.8%**

> \[!NOTE\]
> **Financial Takeaway**
> Despite a $690,000 higher initial investment for the high-precision centrifugal compressor skid, the MVR evaporator pays for its incremental capital cost in **under 8 months**. Over a 10-year operating lifespan, the MVR platform yields **over $6.8 Million in net savings**.

* * *

## 8\. Conclusion & Engineering Selection Best Practices

Selecting between MVR and TVR requires a holistic analysis of thermodynamic boundary conditions, site utility tariffs, and process operational flexibility.

```
                         Evaporator Selection Decision Tree

                          [ Process Feed Stream ]
                                     |
           +-------------------------+-------------------------+
           |                                                   |
    Boiling Point Elevation                             Boiling Point Elevation
         (BPE < 12°C)                                       (BPE > 15°C)
           |                                                   |
  Power Grid Available?                               Site Steam Available?
    /             \                                      /             \
 (Yes)           (No)                                 (Yes)           (No)
   |               |                                    |               |
 [ MVR ]     [ TVR MEE ]                            [ TVR MEE ]   [ Multi-Stage MVR /
 Evaporator   Evaporator                             Evaporator    Roots Blower ]
```

### Engineering Decision Rules

1. **Choose MVR Evaporators When:**


   - Boiling Point Elevation (BPE) of the feed concentrate is **<12°C** (e.g., standard industrial wastewater, dairy whey, sugarcane juice, thin inorganic salt solutions).
   - Electrical grid power is stable, or cheap captive/renewable power (solar/cogeneration) is available (<$0.14/kWh).
   - The plant seeks to eliminate boiler fossil fuel emissions and achieve zero-carbon thermal processing goals.
   - Plot space is constrained; MVR single-effect skids require **50%−60% less footprint** than multi-effect TVR trains.

2. **Choose TVR Evaporators When:**


   - High-pressure boiler steam is already available as a low-cost byproduct of process operations (e.g., waste heat recovery boilers in chemical synthesis, refineries, or biomass power plants).
   - Solution Boiling Point Elevation is extremely high ( **_B_ _P_ _E_ >15°C−25°C**), requiring pressure ratios beyond the efficient operating range of single-stage centrifugal compressors.
   - Grid power is unreliable, expensive (>$0.22/kWh), or peak demand charges make high electrical loads non-viable.
   - Initial capital budget (CAPEX) is strictly limited, and steam infrastructure is pre-existing.

3. **Consider Hybrid MVR + TVR / MEE Architectures When:**


   - Initial pre-concentration (3% to 18% TDS) has low BPE and is handled by a high-efficiency **MVR Falling Film Evaporator**.
   - Final high-viscosity, high-BPE concentration (18% to 45% TDS) is routed to a **TVR-assisted Forced Circulation Effect** or [Agitated Thin Film Evaporator (ATFE)](https://semcogroups.com/process/equipment/atfe) before entering the final crystallizer.

* * *

_SEMCO's process engineering team designs and manufactures custom [MVR Evaporators](https://semcogroups.com/process/equipment/mvr-evaporator), [TVR Multi-Effect Evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator), and complete [Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) (ZLD) systems tailored to your plant's specific thermodynamic parameters. [Contact our engineering team](https://semcogroups.com/contact) for a detailed process simulation, energy audit, and custom equipment sizing proposal._

## Frequently asked questions

Which is cheaper to run, MVR or TVR?

MVR is usually cheaper to run because it replaces most of the steam with electricity, typically 15 to 25 kWh per tonne evaporated. TVR roughly doubles the steam economy of the effect it serves but still needs motive steam. Where steam is very cheap or available as waste heat, TVR can come out ahead.

Which has the lower capital cost?

TVR. A thermocompressor is a simple ejector with no moving parts, while MVR needs a high-speed fan or compressor, a large drive motor and usually more heat transfer area.

Can MVR and TVR be combined?

Yes. Many plants use MVR for bulk evaporation of a low-BPE liquid and a TVR-assisted multi-effect evaporator or forced circulation stage to finish concentrated brine where boiling point rise is too high for MVR.

What data decides between MVR and TVR?

Evaporation rate, annual operating hours, steam cost per tonne, electricity cost per kWh, available steam pressure for TVR, and the liquid's boiling point rise at the final concentration.

Who manufactures MVR evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds MVR evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:MVR EvaporatorsTVR EvaporatorsThermal Vapor RecompressionSteam EjectorsEnergy Optimization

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

[MVR EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/mvr-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Vacuum pump-down time calculatorHow long a vacuum pump takes to evacuate a vessel, or the pump size you need for a target time.](https://semcogroups.com/tools/vacuum-pump-down-time)

## Related Engineering Articles

- [Thermal Vapor Recompression (TVR) vs Steam Ejectors for Energy Efficiency](https://semcogroups.com/blog/tvr-vs-steam-ejector-energy-efficiency)
- [Mechanical Vapor Recompression (MVR) Evaporators: Advanced Engineering Guide](https://semcogroups.com/blog/mvr-evaporator-engineering-guide)
- [Falling Film Evaporators for Dairy & Milk Powder Processing: Sanitary Design, Energy Efficiency, and Mass Balance Optimization](https://semcogroups.com/blog/evaporation-technology-for-dairy-milk-processing)
- [CCTS Emission Targets: Cutting Steam Use in Evaporators and Columns](https://semcogroups.com/blog/ccts-emission-targets-cutting-steam-process-plants)
- [Direct-Fired Heaters vs. Steam-Heated Reboilers for Chemical Distillation: Technical Buyer Comparison Guide](https://semcogroups.com/blog/direct-fired-vs-steam-heated-reboilers)
- [Troubleshooting Vacuum Loss in Steam Jet Ejector Systems](https://semcogroups.com/blog/troubleshooting-vacuum-loss-steam-jet-ejectors)

[Original page](https://semcogroups.com/blog/mechanical-vapor-recompression-vs-thermal-vapor-recompression)
