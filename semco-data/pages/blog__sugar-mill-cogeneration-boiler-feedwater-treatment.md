[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Condensate Polishing and Boiler Feedwater Engineering for Sugar Mill Cogeneration Plants

22 July 202615 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In this article

1. [Executive Summary & Process Overview](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#executive-summary-process-overview)
2. [Detailed Mechanical & Process Design Parameters](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#detailed-mechanical-process-design-parameters)
3. [Sizing Equations, Mass & Energy Balance, and Thermodynamic Logic](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#sizing-equations-mass-energy-balance-and-thermodynamic-logic)
4. [Boiler Feedwater Quality Standards: High-Pressure Cogeneration](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#boiler-feedwater-quality-standards-high-pressure-cogeneratio)
5. [Contaminant Removal & Polishing Technology Architecture](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#contaminant-removal-polishing-technology-architecture)
6. [Comparative Selection Matrix: CPU Technologies](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#comparative-selection-matrix-cpu-technologies)
7. [Deaeration Engineering & Thermal Degasification](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#deaeration-engineering-thermal-degasification)
8. [Real-World Industrial Case Study & Performance Validation](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#real-world-industrial-case-study-performance-validation)
9. [Conclusion & Engineering Best Practices](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment#conclusion-engineering-best-practices)

## 1\. Executive Summary & Process Overview

In modern integrated sugar complexes and bagasse-based cogeneration facilities, thermal efficiency and asset longevity rely on high-pressure steam generation (typically operating between 67 barg and 110 barg at superheat temperatures of 485°C to 540°C). Generating ultra-pure steam at these elevated pressures requires stringent boiler feedwater (BFW) quality to prevent catastrophic turbine blade deposition, superheater tube failure, and boiler drum foaming.

Evaporator condensate recovered from the sugar mill's multiple-effect evaporator ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) train represents up to 80% to 90% of total boiler feedwater makeup. While recycling condensate yields thermal heat recovery (saving millions of kJ/h) and minimizes fresh water intake, raw sugar mill condensate carries critical contaminants:

1. **Sucrose Trace Carryover (_C_ 12_H_ 22_O_ 11):** Entrained juice drops from evaporator vapor spaces. Under high boiler drum temperatures (>300°C), sucrose thermally pyrolyzes into volatile organic acids (acetic, lactic, formic acids) and carbonaceous char. This causes catastrophic pH collapse (down to pH 4.5–5.2) and severe acidic corrosion in economizers and drum surfaces.
2. **Volatile Organics & Ammonia:** Thermal degradation of amino acids in cane juice releases volatile amines and ammonia into Vapor 1 and Vapor 2, raising raw condensate pH while increasing organic carbon loading.
3. **Lubricating Oil & Hydrocarbon Contamination:** Mill drive turbine gland leaks, pump seals, and heavy oil lubricated bearings introduce emulsified hydrocarbons into return condensate headers.
4. **Dissolved Gases (_O_ 2, _C_ _O_ 2):** Ingress of atmospheric air during low-load operation or raw water makeup saturates condensate with dissolved oxygen, driving aggressive pitting corrosion in carbon steel pipework.

```
       +-------------------------------------------------------------------+
       |                 SUGAR FACTORY EVAPORATOR TRAIN                    |
       |  +-------------+   +-------------+   +-------------+   +--------+  |
       |  |  Effect I   |   |  Effect II  |   | Effect III  |   |Effect IV| |
       |  +------+------+   +------+------+   +------+------+   +---+----+  |
       +---------|-----------------|-----------------|--------------|------+
                 | Vapor 1         | Vapor 2         | Vapor 3      | Vapor 4
                 v                 v                 v              v
           [ High Quality ]  [ Med-High Quality]  [ High Organic ] [ Foul / Reject ]
           [ Condensate   ]  [  Condensate     ]  [ Sugar Trace  ] [ Condensate   ]
                 |                 |                 |              |
                 +--------+--------+                 v              v
                          |                     [ Divert / ]   [ Process Use / ]
                          v                     [ Process  ]   [ ETP Treatment ]
              +-----------------------+
              | OIL / SUGAR GUARD &   | <--- Online Refractometer & TOC Divert
              | TRACE REMOVAL SYSTEM  |
              +-----------+-----------+
                          |
                          v
              +-----------------------+
              | CONDENSATE POLISHING  | <--- Mixed Bed / Powdered Resin CPU
              |   UNIT (CPU SYSTEM)   |
              +-----------+-----------+
                          | Polished Condensate (< 0.2 µS/cm, TOC < 0.2 ppm)
                          v
              +-----------------------+
              | HIGH-PRESSURE SPRAY   | <--- LP Steam & Chemical Oxygen Scavenger
              |   CUM TRAY DEAERATOR  |
              +-----------+-----------+
                          | Feedwater (DO < 7 ppb, 105 - 130°C)
                          v
              +-----------------------+
              |  HIGH-PRESSURE COGEN  | (67 barg - 110 barg)
              |     BOILER SYSTEM     |
              +-----------------------+
```

To enable safe condensate recycling, a robust condensate treatment block must incorporate continuous online quality monitoring with fast divert valves, guard filters for oil and sugar, ion exchange condensate polishing units (CPU), and a high-performance mechanical thermal deaerator.

* * *

## 2\. Detailed Mechanical & Process Design Parameters

Designing feedwater systems for sugar mill cogeneration plants requires adherence to international mechanical [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) codes, shell-and-tube design standards, and water purity specifications.

### 2.1 Applicable International Codes & Standards

- **ASME Section I:** Power Boilers (Drum design, piping integrity, safety valves).
- **ASME Section VIII, Division 1:** Unfired [Pressure Vessels](https://semcogroups.com/process/equipment/pressure-vessel) (Deaerator [storage tanks](https://semcogroups.com/process/equipment/storage-tank), CPU ion exchange columns, carbon filters).
- **ASME PTC 19.11:** Steam and Water Sampling, Conditioning, and Analysis in the Power Cycle.
- **TEMA Class R:** Tubular Exchanger Manufacturers Association standards for condensate heat recovery exchangers.
- **API 650 / API 650 Appendix X:** Welded Tanks for Oil/Condensate Storage (Duplex and Austenitic stainless steel fabrications).

### 2.2 Material & Metallurgical Selection Matrix

Because sugar condensate can instantly shift from neutral to highly acidic during an evaporator carryover upset, metallurgical selection must resist volatile organic acid corrosion and chloride-induced stress corrosion cracking (SCC).

| Component / Subsystem | Primary Process Fluid | Corrosive / Thermal Risk | Recommended Metallurgy | Equivalent UNS Standard |
| --- | --- | --- | --- | --- |
| **Raw Evaporator Condensate Headers** | Unpolished Condensate (V1/V2) | Carbonic acid, trace acetic acid, 70−110°C | Stainless Steel 316L | UNS S31603 |
| **Polished Condensate Piping** | High Purity Water (<0.2μS/cm) | Flow-accelerated corrosion (FAC), ultra-pure water leaching | Stainless Steel 304L / 316L | UNS S30403 / S31603 |
| **CPU Vessel Shell & Strainers** | Demineralized Condensate + Acid/Caustic Regenerants | Hydrochloric Acid (_H_ _C_ _l_), Sodium Hydroxide (_N_ _a_ _O_ _H_), trace _C_ _l_ − | Duplex 2205 / Rubber-lined CS | UNS S31803 / Rubber Lined |
| **High-Sugar Condensate Divert Valve Body** | Hot Sugar Water / Sludge | Erosion-corrosion, organic acid attack | Duplex 2205 / Hastelloy C-276 | UNS S31803 / UNS N10276 |
| **Deaerator Spray Nozzles & Internal Trays** | Hot Water + Steam + Stripped _O_ 2/ _C_ _O_ 2 | Dynamic cavitation, wet _C_ _O_ 2 acid attack, thermal fatigue | Stainless Steel 316L / Duplex 2205 | UNS S31603 / UNS S31803 |
| **Chemical Injection Quills (Oxygen Scavenger)** | Concentrated Carbohydrazide / Hydrazine | High chemical stress, local concentration cell corrosion | Hastelloy C-276 | UNS N10276 |
| **Boiler Feedwater Pump (BFP) Impellers** | Deaerated BFW (110−140°C) | High velocity cavitation, erosion-corrosion | Super Duplex 2507 / CA6NM | UNS S32750 / ASTM A743 |

* * *

## 3\. Sizing Equations, Mass & Energy Balance, and Thermodynamic Logic

### 3.1 Evaporator Condensate Entrainment & Thermal Pyrolysis Logic

Sucrose (_C_ 12_H_ 22_O_ 11) entrained in vapor decomposes under thermal stress inside the boiler drum according to two primary pathways:

1. **Complete Aerobic Oxidation:** _C_ 12_H_ 22_O_ 11+12_O_ 2Δ⟶12 _C_ _O_ 2+11_H_ 2 _O_

2. **Anaerobic Thermal Pyrolysis (Acidogenesis):** _C_ 12_H_ 22_O_ 11Δ,>250°C⟶4 _C_ _H_ 3 _C_ _O_ _O_ _H_ (Acetic Acid)+4 _H_ _C_ _O_ _O_ _H_ (Formic Acid)+Carbonaceous Char


The sudden generation of hydrogen ions (_H_ +) depresses boiler water pH according to:
_p_ _H_ =−log10\[_H_ +\]
For every 1 ppm of sucrose entrained and pyrolyzed, up to 0.7 ppm of volatile organic acid is generated, driving boiler drum pH down from 9.5 to <5.5 within minutes.

### 3.2 Condensate Polishing Unit (CPU) Hydrosizing Equations

The design of a Deep-Bed Mixed Bed Condensate Polishing Unit requires balancing linear hydraulic velocity (_u_ _v_), resin bed contact time, and vessel pressure drop (Δ _P_).

```
              Q (m³/h) High-Purity Condensate Inlet
                              |
                              v
                   +---------------------+
                   |   Distribution Hub  |
                   +----------+----------+
                              |
            ==================v==================
            |  Strong Acid Cation (SAC) Resin   |   Bed Depth L = 1.0 - 1.5 m
            |  Strong Base Anion (SBA) Resin    |   Hydraulic Void Fraction ε = 0.38 - 0.40
            ==================+==================
                              |
                              v
                   +---------------------+
                   |  Johnson Screen Hub |
                   +----------+----------+
                              |
                              v
                  Polished Outlet (ΔP via Carman-Kozeny)
```

#### Linear Specific Velocity (_u_ _v_):

_u_ _v_=_Q__A_ _b_ _e_ _d_=4 _Q_π·_D_ 2_v_ _e_ _s_ _s_ _e_ _l_

Where:

- _Q_ = Condensate volumetric flow rate (m3/h)
- _A_ _b_ _e_ _d_ = Cross-sectional area of the resin vessel (m2)
- _D_ _v_ _e_ _s_ _s_ _e_ _l_ = Internal diameter of CPU vessel (m)
- Operating range for CPU service: _u_ _v_=30 to 60 m/h (higher than standard demineralizer beds due to low ion load).

#### Pressure Drop (Δ _P_) Across Monosphere Resin Bed (Carman-Kozeny Equation):

Δ _P_ =150·μ·_u_ _v_· _L_·(1−ε)2_d_ 2_p_·ε3

Where:

- Δ _P_ = Pressure drop across the resin bed (Pa)
- μ = Dynamic viscosity of condensate at operating temperature Pa·s (Note: at 80°C, μ≈0.355×10−3 Pa·s)
- _u_ _v_ = Superficial linear velocity (m/s)
- _L_ = Resin bed depth (m), typically 1.0 m to 1.5 m
- ε = Bed void fraction (typically 0.38 to 0.40)
- _d_ _p_ = Mean harmonic diameter of resin beads (m), typically 0.60×10−3 m (600μm)

#### Resin Operating Exchange Capacity Calculation:

The service run duration (_T_ _r_ _u_ _n_, hours) between regenerations is calculated by:
_T_ _r_ _u_ _n_=_V_ _r_ _e_ _s_ _i_ _n_·_C_ _o_ _p_ _e_ _r_ _a_ _t_ _i_ _n_ _g__Q_·∑(_C_ _i_ _n_, _i_)

Where:

- _V_ _r_ _e_ _s_ _i_ _n_ = Total ion exchange resin volume (m3)
- _C_ _o_ _p_ _e_ _r_ _a_ _t_ _i_ _n_ _g_ = Operating capacity of resin (eq/m3 or kgr/ft3)
- _C_ _i_ _n_, _i_ = Total equivalent ionic concentration of ion _i_ in condensate (eq/m3 or meq/L)

### 3.3 Deaerator Thermodynamic & Dissolved Gas Mass Balance

Deaeration operates on **Henry's Law** and **Dalton's Law of Partial Pressures**.

#### Henry's Law:

_C_ _g_=_K_ _H_( _T_)·_P_ _g_

Where:

- _C_ _g_ = Equilibrium concentration of dissolved gas (_O_ 2 or _C_ _O_ 2) in liquid phase (mg/L)
- _K_ _H_( _T_) = Temperature-dependent Henry's Law constant (mg/L·bar−1)
- _P_ _g_ = Partial pressure of the gas above the liquid film (bar)

As steam heats the incoming condensate droplets to saturation temperature (_T_ _s_ _a_ _t_ at deaerator operating pressure), the solubility constant _K_ _H_( _T_) approaches zero. Concurrently, scrubbing steam sweeps away liberated gases, driving _P_ _g_→0, forcing _C_ _g_→0.

```
                            Steam Phase (P_steam)
     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
          |              |              |              |
          v              v              v              v
     +---------+    +---------+    +---------+    +---------+
     | Droplet |    | Droplet |    | Droplet |    | Droplet |  Condensate Droplets
     | (T_sat) |    | (T_sat) |    | (T_sat) |    | (T_sat) |  (K_H -> 0)
     +----+----+    +----+----+    +----+----+    +----+----+
          |              |              |              |
          +--------------+--------------+--------------+
                         |
                         v (O2, CO2 liberated to steam vapor phase)
             Stripped Gas Venting (P_g -> 0)
```

#### Heat and Mass Balance Equations across Spray-cum-Tray Deaerator:

```
  Condensate Inlet (m_cond, h_cond)          Pegging Steam (m_steam, h_steam)
                 |                                      |
                 v                                      v
          +----------------------------------------------------+
          |              DEAERATOR SPRAY CHAMBER               |
          |       +------------------------------------+       |
          |       |     PERFORATED TRAY CASCADE TIER   |       |
          |       +------------------------------------+       |
          +-------------------------+--------------------------+
                                    |
                                    +---> Vent Losses (m_vent, h_vent)
                                    |
                                    v
                       Deaerated Feedwater Outlet
                        (m_fw = m_cond + m_steam - m_vent)
                        (h_fw @ saturation temp T_sat)
```

**Overall Mass Balance:** _m_ _f_ _w_=_m_ _c_ _o_ _n_ _d_+_m_ _s_ _t_ _e_ _a_ _m_−_m_ _v_ _e_ _n_ _t_

**Overall Energy (Enthalpy) Balance:** _m_ _c_ _o_ _n_ _d_·_h_ _c_ _o_ _n_ _d_+_m_ _s_ _t_ _e_ _a_ _m_·_h_ _s_ _t_ _e_ _a_ _m_=_m_ _f_ _w_·_h_ _f_ _w_+_m_ _v_ _e_ _n_ _t_·_h_ _v_ _e_ _n_ _t_

Substituting _m_ _f_ _w_:
_m_ _s_ _t_ _e_ _a_ _m_=_m_ _c_ _o_ _n_ _d_·(_h_ _f_ _w_−_h_ _c_ _o_ _n_ _d_)+_m_ _v_ _e_ _n_ _t_·(_h_ _v_ _e_ _n_ _t_−_h_ _f_ _w_)_h_ _s_ _t_ _e_ _a_ _m_−_h_ _f_ _w_

Where:

- _m_ _c_ _o_ _n_ _d_,_m_ _s_ _t_ _e_ _a_ _m_,_m_ _f_ _w_,_m_ _v_ _e_ _n_ _t_ = Mass flow rates of condensate, pegging steam, feedwater, and vent steam (kg/h)
- _h_ _c_ _o_ _n_ _d_ = Specific enthalpy of incoming condensate (kJ/kg)
- _h_ _s_ _t_ _e_ _a_ _m_ = Specific enthalpy of incoming heating steam (kJ/kg)
- _h_ _f_ _w_ = Specific enthalpy of saturated liquid in [storage tank](https://semcogroups.com/process/equipment/storage-tank) (kJ/kg)
- _h_ _v_ _e_ _n_ _t_ = Specific enthalpy of vented vapor mixture (kJ/kg)

* * *

## 4\. Boiler Feedwater Quality Standards: High-Pressure Cogeneration

To prevent boiler tube failures caused by caustic gouging, hydrogen damage, or overheating due to scale formation, feedwater must comply with **ASME Consensus Guidelines for Water Quality in Modern Industrial Boilers** (ASME CRTD-Vol 34).

### 4.1 ASME Water Quality Requirements by Pressure Class

| Water Parameter | Unit | Low Pressure Boiler (<30 barg) | Medium Pressure Boiler (30−66 barg) | High Pressure Cogen (67−100 barg) | Ultra-HP Cogen (>100 barg) |
| --- | --- | --- | --- | --- | --- |
| **pH at 25°C** | - | 8.5−9.5 | 8.8−9.2 | 9.0−9.6 | 9.1−9.4 |
| **Specific Conductivity at 25°C** | μS/cm | <15 | <5.0 | <0.3 | <0.15 |
| **Cation Conductivity (after Acid Column)** | μS/cm | <5.0 | <1.0 | <0.2 | <0.10 |
| **Dissolved Oxygen (_O_ 2)** | ppb (μg/L) | <20 | <7 | <7 | <3 |
| **Total Hardness (as _C_ _a_ _C_ _O_ 3)** | ppm (mg/L) | <0.5 | <0.05 | Zero (<0.002) | Zero (<0.001) |
| **Total Silica (as _S_ _i_ _O_ 2)** | ppm (mg/L) | <0.2 | <0.05 | <0.02 | <0.01 |
| **Total Iron (as _F_ _e_)** | ppm (mg/L) | <0.1 | <0.020 | <0.010 | <0.005 |
| **Total Copper (as _C_ _u_)** | ppm (mg/L) | <0.02 | <0.005 | <0.002 | <0.001 |
| **Total Organic Carbon (TOC / Sugar)** | ppm (mg/L) | <2.0 | <0.5 | <0.2 | <0.05 |
| **Sodium (as _N_ _a_)** | ppb (μg/L) | Not Specified | <20 | <10 | <3 |

* * *

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Condensate%20Polishing%20and%20Boiler%20Feedwater%20Engineering%20for%20Su) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Condensate%20Polishing%20and%20Boiler%20Feedwater%20Engineering%20for%20Sugar%20Mill%20Cogeneratio.)

## 5\. Contaminant Removal & Polishing Technology Architecture

```
                               RAW CONDENSATE INLET
                                        |
                                        v
                    +---------------------------------------+
                    |  Continuous Online Monitoring Hub     |
                    |  - Refractometric Sugar Detector      |
                    |  - Cation & Specific Conductivity     |
                    |  - High Temperature TOC Analyzer      |
                    +-------------------+-------------------+
                                        |
                     Pass Quality Check | Sugar / Oil Contamination Spike
                    +-------------------+-------------------+
                    |                                       |
                    v                                       v
      +---------------------------+           +---------------------------+
      | Triple-Deck Coalescer &   |           | Fast Actuating 3-Way      |
      | Oil Guard Filter          |           | Automatic Divert Valve    |
      +-------------+-------------+           +-------------+-------------+
                    |                                       |
                    v                                       v
      +---------------------------+           +---------------------------+
      | Deep-Bed Mixed Bed CPU /  |           | Process Water Storage /   |
      | Powdered Resin Unit       |           | Effluent Treatment Plant  |
      +-------------+-------------+           +---------------------------+
                    |
                    v
      +---------------------------+
      | Polished Condensate Header|
      | to Deaerator Storage Tank |
      +---------------------------+
```

### 5.1 Online Sugar Detection & Fast Divert Protection Assembly

Because sugar carryover can ruin millions of dollars in ion exchange resins within hours, a fast-divert system is the primary defense line:

1. **Inline Differential Refractometer:** Detects bulk sugar carryover (>5 ppm) with a response time of <2 seconds.
2. **Cation Conductivity Analyzer:** Measures organic acid breakdown products (_H_ _C_ _O_ _O_ −, _C_ _H_ 3 _C_ _O_ _O_ −) following a miniature heated sample resin column. High cation conductivity (>0.5μS/cm) trips the system.
3. **High-Temperature Combustion TOC Analyzer:** Measures total organic carbon continuously down to 10 ppb.
4. **Fast-Acting Pneumatic 3-Way Valve:** Switches condensate flow from the CPU feed header to the Effluent Treatment Plant (ETP) or raw juice imbibition tank within 3 to 5 seconds of an alarm threshold breach.

### 5.2 Oil Separation Technology (Coalescing & Guard Filtration)

Hydrocarbon ingress from turbine seals and mechanical gearboxes is removed using a dual-stage setup:

- **Stage 1: Oleophilic Coalescing Filter:** Matrix of polypropylene microfiber media forces micro-emulsified oil droplets (1−5μm) to coalesce into macroscopic droplets (>50μm), which float to a top skim chamber.
- **Stage 2: Granular Activated Carbon (GAC) Guard Bed:** Macroporous coconut-shell activated carbon absorbs dissolved hydrocarbons, protecting downstream ion exchange resins from oil-coating fouling.

### 5.3 Condensate Polishing Units: Mixed Bed vs. Powdered Resin Systems

#### Deep-Bed Mixed Bed Polisher:

Contains an intimate mixture of **Strong Acid Cation (SAC)** resin in _H_ + form and **Strong Base Anion (SBA)** resin in _O_ _H_ − form at a volumetric ratio of 1:1 to 1:2 (SAC:SBA).

- **Mechanism:** Cation Exchange: _R_ −_H_ ++ _N_ _a_ +⇌ _R_ − _N_ _a_ ++_H_ +Anion Exchange: _R_ − _O_ _H_ −+ _C_ _l_ −⇌ _R_ − _C_ _l_ −+ _O_ _H_ −Neutralization: _H_ ++ _O_ _H_ −⇌_H_ 2 _O_

- **Resin Fouling Mitigation:** Sugar molecules can become physically trapped within standard microporous resin pores, degrading kinetics and promoting bacterial slime growth. To prevent this, **macroporous resins** with structured pore diameters (>40 nm) are specified.


#### Powdered Resin Filter/Polisher (Precoat System):

Uses finely ground SAC and SBA resins (40−70μm) precoated onto inert SS316L wedge-wire element septums. The precoat acts as a 5-micron mechanical filter and an ion exchange bed simultaneously.

* * *

## 6\. Comparative Selection Matrix: CPU Technologies

The selection of a condensate polishing system for a sugar mill cogeneration plant depends on raw condensate quality, thermal profile, capital availability, and operational philosophy.

| Evaluation Parameter | Deep-Bed Mixed Bed CPU | Powdered Resin Precoat CPU | Sodium Cycle Polish (Softener) | Membrane-based (RO + EDI) CPU |
| --- | --- | --- | --- | --- |
| **Max Operating Temperature** | 60−70°C (Anion limit) | 80−100°C (Disposability) | 120°C | 45°C (Strict RO Membrane Limit) |
| **Effluent Quality (Conductivity)** | <0.1μS/cm | <0.2μS/cm | 2.0−10.0μS/cm | <0.08μS/cm |
| **Silica (_S_ _i_ _O_ 2) Removal Capability** | Excellent (<10 ppb) | Moderate (<20 ppb) | Zero (Does not remove silica) | Excellent (<5 ppb) |
| **Sugar Trace Resilience** | Moderate (Requires Macroporous Resin) | Excellent (Precoat spent & discarded) | Poor (Fouling occurs) | Poor (Membrane bio-fouling) |
| **CAPEX Requirement** | High | Medium | Low | Very High |
| **OPEX Requirement** | Medium (Acid/Caustic regenerants) | High (Consumable resin powder) | Low (_N_ _a_ _C_ _l_ Salt) | Medium (Membrane replacement & power) |
| **Regeneration Effluent Volume** | 3−5% of treated volume | Zero (Solid waste resin disposal) | 2−4% of treated volume | 15−25% (RO Reject Stream) |
| **Footprint Requirements** | Large | Compact | Medium | Very Large (Heat Exchangers + RO + EDI) |
| **Recommended Application** | High Pressure (>80 barg) Cogen | Medium-High Pressure (40−80 barg) | Low Pressure (<25 barg) Industrial | Specialty Ultra-Pure Applications |

* * *

## 7\. Deaeration Engineering & Thermal Degasification

Thermal deaeration removes dissolved oxygen (_O_ 2) and carbon dioxide (_C_ _O_ 2) to non-corrosive levels (<7 ppb _O_ 2) while raising feedwater enthalpy prior to the economizer.

### 7.1 Spray-cum-Tray Deaerator Architecture

```
                  UNPOLISHED / POLISHED CONDENSATE INLET
                                    |
                                    v
                    +-------------------------------+
                    |  Spring-Loaded Spray Nozzles  |  (Atomizes into 50-100 µm droplets)
                    +---------------+---------------+
                                    |
                                    v
    +---------------------------------------------------------------+
    |                  TRAY CHAMBER (SS316L / DUPLEX 2205)          |
    |  +---------------------------------------------------------+  |
    |  |  Tier 1: Perforated Distribution Trays                  |  |
    |  +---------------------------------------------------------+  |
    |  |  Tier 2: Interlocking Cascade Trays                     |  |
    |  +---------------------------------------------------------+  |
    |  |  Tier 3: Counter-Current Steam Scrubbing Zone           |  |
    |  +---------------------------------------------------------+  |
    +-------------------------------+-------------------------------+
                                    |
                                    v
    +---------------------------------------------------------------+
    |             HORIZONTAL BFW STORAGE TANK (ASME SEC VIII)       |
    |                                                               |
    |  ~~~~~~~~~~~~~~~~ Saturated Water Level ~~~~~~~~~~~~~~~~~~~  |
    |                                                               |
    +-------------------------------+-------------------------------+
                                    |
                                    v
                       BFW PUMP SUCTION (NPSHA > NPSHR)
```

#### 1\. Spray Valve Atomization Zone:

Incoming condensate enters the upper deaerator dome through spring-loaded variable-orifice spray valves constructed from **SS316L** or **Duplex 2205**. The valves atomize the water into small droplets (50−100μm diameter), maximizing the gas-liquid interfacial area per unit mass:
_a_ =6ρ_w_·_d_ _m_

Where:

- _a_ = Specific surface area (m2/kg)
- _d_ _m_ = Mean droplet diameter (m)

This rapid surface expansion heats condensate to within 1−2°C of saturation temperature in milliseconds, liberating up to 90% to 95% of dissolved gases.

#### 2\. Tray Cascade Scrubbing Zone:

Water flows downward by gravity over a series of staggered, perforated cascade trays manufactured from **Duplex 2205 (UNS S31803)**. Low-pressure pegging steam (1.5−3.5 barg, extracted from turbine exhaust or Vapor 1) flows counter-currently upward through the tray perforations. The scrubbing action strips remaining trace oxygen molecules down to <7 ppb.

### 7.2 Mechanical Shell Sizing (ASME Section VIII Div 1)

The horizontal storage vessel provides thermal surge capacity (typically sized for 15 to 20 minutes of continuous maximum boiler feed pump demand).

#### Shell Wall Thickness Calculation (_t_):

_t_ =_P_ _d_ _e_ _s_ _i_ _g_ _n_· _R__S_· _E_ −0.6·_P_ _d_ _e_ _s_ _i_ _g_ _n_+_C_ _a_

Where:

- _t_ = Minimum required shell thickness (mm)
- _P_ _d_ _e_ _s_ _i_ _g_ _n_ = Internal design pressure (MPa or N/mm2), typically 1.10×Maximum Operating Pressure
- _R_ = Inside radius of storage tank shell (mm)
- _S_ = Maximum allowable stress value for shell material (MPa) (e.g., SA-516 Grade 70 carbon steel at 150°C≈138 MPa)
- _E_ = Joint efficiency factor (1.0 for 100% Radiographic Testing per UW-11A)
- _C_ _a_ = Corrosion allowance (mm), typically 3.0 mm for boiler feedwater service.

### 7.3 Chemical Oxygen Scavenging

While mechanical deaeration reduces dissolved oxygen to <7 ppb, chemical oxygen scavengers are dosed into the deaerator storage tank outlet line to scavenge residual dissolved oxygen down to absolute zero (<1 ppb).

```
         O2 Removal Efficiency vs Operating Temperature
  100% +------------------------------------------------------***  (Target: < 1-3 ppb)
       |                                                 *****
   80% |                                            *****
       |                                       *****
   60% |                                  *****
       |                             *****
   40% |                        *****
       |                   *****
   20% |              *****
    0% +--------------+-------------------+-------------------+
      20°C          60°C                100°C               125°C
                      Temperature (°C)
```

#### Chemical Scavenger Selection Analysis:

1. **Sodium Sulfite (_N_ _a_ 2 _S_ _O_ 3):** 2 _N_ _a_ 2 _S_ _O_ 3+_O_ 2→2 _N_ _a_ 2 _S_ _O_ 4


   - **Limitation:** Strictly **prohibited** in boilers operating above 60 barg. At elevated drum temperatures (>280°C), sodium sulfite thermally decomposes into corrosive gases:
     _N_ _a_ 2 _S_ _O_ 3+_H_ 2 _O_ Δ⟶2 _N_ _a_ _O_ _H_ + _S_ _O_ 2↑4 _N_ _a_ 2 _S_ _O_ 3Δ⟶3 _N_ _a_ 2 _S_ _O_ 4+ _N_ _a_ 2 _S_(promotes _H_ 2 _S_ acid attack)
   - Sodium sulfite also increases Boiler Total Dissolved Solids (TDS), necessitating higher blowdown rates.

2. **Hydrazine (_N_ 2_H_ 4):** _N_ 2_H_ 4+_O_ 2→2_H_ 2 _O_ +_N_ 2↑


   - Passivates magnetite layers on steel tubes:
     6 _F_ _e_ 2_O_ 3+_N_ 2_H_ 4→4 _F_ _e_ 3_O_ 4+2_H_ 2 _O_ +_N_ 2↑
   - **Limitation:** Known human carcinogen; handling requires strict environmental controls.

3. **Carbohydrazide ((_N_ 2_H_ 3)2 _C_ _O_) \- Preferred Standard:**(_N_ 2_H_ 3)2 _C_ _O_ +2_O_ 2→2_N_ 2↑+3_H_ 2 _O_ + _C_ _O_ 2↑


   - Non-volatile, safe-to-handle solid organic compound. Hydrolyzes at temperatures above 135°C into hydrazine and carbon dioxide, providing volatile passivating protection throughout superheaters and steam turbine circuits without adding TDS to the boiler drum.

* * *

## 8\. Real-World Industrial Case Study & Performance Validation

### 8.1 Facility Profile & Baseline Engineering Challenge

- **Facility:** Integrated 10,000 TCD Sugar Mill & 45 MW Cogeneration Power Plant.
- **Boiler Specification:** 110 TPH Water-tube Boiler operating at 87 barg and 515°C superheat steam.
- **Baseline Configuration:** Mixed evaporator condensate (Vapor 1 through Vapor 4) fed directly to an old atmospheric spray deaerator without condensate polishing.

#### Operating Problems Observed:

1. Periodic sugar entrainment spikes (>20 ppm) caused boiler water pH to drop from 9.5 down to 5.1, requiring emergency boiler trips.
2. Silica carryover (_S_ _i_ _O_ 2>0.08 ppm) in superheated steam caused hard glass scale deposits on HP turbine first-stage nozzles, degrading turbine efficiency by 6.4% per campaign.
3. Severe pitting corrosion in the economizer header due to high dissolved oxygen (45 ppb) from poor deaerator tray design.

### 8.2 Systems Engineering Retrofit Executed by SEMCO

1. **Condensate Segregation & Guard Installation:** Segregated condensate streams. Vapor 3 and 4 condensate diverted to process imbibition. Vapor 1 and 2 (120 TPH) routed through an automated inline sampling skid containing continuous refractive index detectors and cation conductivity meters linked to a 3-way fast-divert valve.
2. **Installation of Deep-Bed CPU:** Installed a 2x100% duty Macroporous Deep-Bed Mixed Bed Condensate Polishing Unit featuring Duplex 2205 Johnson-screen strainers and SS316L vessel lining.
3. **Deaerator Upgrade:** Replaced atmospheric deaerator with an ASME Section VIII Div 1 certified Spray-cum-Tray Pressurized Deaerator (2.1 barg,135°C) built with SS316L spray valves and Duplex 2205 tray assemblies. Dosing shifted from sodium sulfite to carbohydrazide.

### 8.3 Field Performance Validation & Operating Results Data

```
              BOILER WATER SILICA & pH TREND (PRE VS POST RETROFIT)
  pH Scale                                                     Silica Scale (ppm)
  10.0 +=======================================================+ 0.00
       | pH (Post-Retrofit Stable: 9.4)                         |
   9.0 +-------------------------------------------------------+ 0.02 (ASME HP Limit)
       |                                                       |
   8.0 +                                      Silica (Post:0.01)| 0.04
       |                                                       |
   7.0 +                                                       | 0.06
       |                                                       |
   6.0 +                                                       | 0.08
       | pH Upset (Pre-Retrofit: 5.1)   Silica (Pre: 0.09)     |
   5.0 +-------------------------------------------------------+ 0.10
       Day 1   Day 5   Day 10   Day 15   Day 20   Day 25   Day 30
```

The table below documents field analytical measurements pre- and post-retrofit over a 120-day continuous crushing season:

| Analytical Parameter | Sample Location | Pre-Retrofit Baseline | Post-Retrofit Performance | ASME Target Limit (67−100 barg) | Improvement (%) |
| --- | --- | --- | --- | --- | --- |
| **Cation Conductivity** | CPU / BFW Inlet | 2.8−12.4μS/cm | **0.08−0.12μS/cm** | <0.20μS/cm | **98.5% Reduction** |
| **Total Organic Carbon (TOC)** | Boiler Feedwater | 4.5−28.0 ppm | **<0.12 ppm** | <0.20 ppm | **99.5% Reduction** |
| **Total Silica (_S_ _i_ _O_ 2)** | Boiler Water Drum | 0.09 ppm | **0.012 ppm** | <0.02 ppm | **86.7% Reduction** |
| **Dissolved Oxygen (_O_ 2)** | Deaerator Outlet | 35−55 ppb | **<2.0 ppb** | <7.0 ppb | **95.5% Reduction** |
| **Continuous Blowdown Rate** | Boiler Drum | 8.5% | **1.1%** | N/A | **87.0% Blowdown Savings** |
| **Turbine Blade Deposition** | HP Turbine First Stage | Severe (Hard Glass) | **Zero Deposition Observed** | Zero Growth | **100% Asset Protection** |
| **Thermal Fuel Savings** | Bagasse Consumption | Baseline Reference | **−4.8 Tons Bagasse/Hour** | N/A | **~$280,000 USD/Season Saved** |

* * *

## 9\. Conclusion & Engineering Best Practices

Recycling sugar mill evaporator condensate into high-pressure cogeneration boilers requires stringent process boundaries, robust equipment design, and automated safety controls.

### 9.1 Core Engineering Checklist

```
  [✓] STEP 1: SEGREGATE CONDENSATE STREAMS
      - Route Vapor 1 & 2 to CPU / Boiler Feed
      - Route Vapor 3, 4 & 5 to Process / Imbibition / ETP

  [✓] STEP 2: DUAL-GUARD FAST DIVERT ASSEMBLY
      - Install Refractometer + Cation Conductivity + TOC Skid
      - Configure 3-Way Pneumatic Fast-Divert Valve (< 3-sec actuation)

  [✓] STEP 3: SPECIFY METALLURGY FOR CORROSION & ACID SHOCKS
      - Raw condensate lines: SS316L (UNS S31603)
      - CPU internal strainers & Deaerator trays: Duplex 2205 (UNS S31803)
      - Chemical injection quills: Hastelloy C-276 (UNS N10276)

  [✓] STEP 4: SELECTION & HYDROSIZING OF CPU
      - Select Macroporous Monosphere Resins to prevent organic fouling
      - Design linear flow velocity within 30 - 60 m/h

  [✓] STEP 5: PRESSURIZED THERMAL DEAERATION
      - Upgrade to ASME Sec VIII Div 1 Spray-cum-Tray Deaerator
      - Ensure mechanical gas removal to < 7 ppb DO
      - Dose Carbohydrazide in place of Sodium Sulfite for boilers > 60 barg
```

By integrating continuous TOC monitoring, macroporous mixed-bed condensate polishing, and pressurized tray-type deaeration, sugar mill cogeneration facilities can maintain ASME-compliant feedwater purity (<0.2μS/cm cation conductivity, <0.02 ppm silica, <2 ppb _O_ 2), protecting boiler and turbine assets while maximizing thermal energy recovery.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Condensate PolishingSugar Mill CogenerationBoiler FeedwaterASME Water QualityDeaeration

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

[Pressure vessel thickness (ASME VIII-1)Shell and head thickness under internal pressure, corrosion allowance, plate selection and MAWP.](https://semcogroups.com/tools/pressure-vessel-thickness-calculator) [Saturated steam table calculatorTemperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table)

## Related Engineering Articles

- [How Chemical Plants Can Cut Groundwater Use 20% (CGWA Rules)](https://semcogroups.com/blog/reduce-groundwater-use-process-plants-cgwa)
- [High-Pressure Stripping & Evaporation Systems for Petrochemical Effluent & Sour Water Treatment](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries)
- [Zero Liquid Discharge Systems for Textile & Dyeing Unit Effluents: Engineering Guide](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide)
- [Black Liquor Evaporator Systems in Pulp & Paper Mills: Process Engineering, Viscosity Dynamics, and Scaling Control](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor)
- [Amidification Reactor Design: Water Removal, End Point and Faults](https://semcogroups.com/blog/amidification-reactor-design-water-removal-troubleshooting)

[Original page](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment)
