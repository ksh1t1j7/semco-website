[Back to all articles](https://semcogroups.com/blog)

Zero Liquid Discharge

# Zero Liquid Discharge Systems for Textile & Dyeing Unit Effluents: Engineering Guide

Updated 13 November 202615 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Textile ZLD plants treat dye-house effluent through biological and chemical pretreatment, RO to recover most of the water, and evaporation of the RO reject in MEE or MVR. Sodium sulphate or sodium chloride used in dyeing can be recovered by crystallisation and reused in the dye baths. Foaming from surfactants and organics in the reject are the main evaporator challenges.

SEMCO designs and builds this

[Pulse Jet Bag Filter manufacturer in Pune, India](https://semcogroups.com/process/equipment/bag-filter)

Specifications, sizes we build, and a budget quote for your duty.

[View Pulse Jet Bag Filter](https://semcogroups.com/process/equipment/bag-filter)

In this article

01. [Executive Summary & Industrial Context](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#executive-summary-industrial-context)
02. [Effluent Characterization & Process Architecture](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#effluent-characterization-process-architecture)
03. [Advanced Pre-Treatment & Color Removal Dynamics](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#advanced-pre-treatment-color-removal-dynamics)
04. [High-Salinity RO Reject Treatment & High-Recovery Membranes](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#high-salinity-ro-reject-treatment-high-recovery-membranes)
05. [Fractional Salt Recovery: Sodium Sulfate (Na2SO4) vs. Sodium Chloride (NaCl)](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#fractional-salt-recovery-sodium-sulfate-na2so4-vs-sodium-chl)
06. [Thermal Concentration & Evaporation System (MEE + ATFD)](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#thermal-concentration-evaporation-system-mee-atfd)
07. [Mechanical & Process Design Parameters (ASME, TEMA, API)](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#mechanical-process-design-parameters-asme-tema-api)
08. [Sizing Equations & Thermodynamic / Mass Balance Logic](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#sizing-equations-thermodynamic-mass-balance-logic)
09. [Metallurgical Selection & Corrosion Control Matrix](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#metallurgical-selection-corrosion-control-matrix)
10. [Comparative Analysis Selection Matrices](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#comparative-analysis-selection-matrices)
11. [Real-World Engineering Case Study: 1,000 m³/day (1 MLD) Textile ZLD Plant](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#real-world-engineering-case-study-1-000-m-day-1-mld-textile-)
12. [Conclusion & Engineering Best Practices](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#conclusion-engineering-best-practices)
13. [Frequently asked questions](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide#faq)

## Executive Summary & Industrial Context

The textile processing and wet-dyeing industry represents one of the most water-intensive and chemically complex manufacturing sectors globally. Wet processing stages—including desizing, scouring, bleaching, mercerizing, dyeing, and printing—consume between 80 to 150 liters of fresh water per kilogram of processed fabric. The resulting wastewater is characterized by extreme chemical heterogeneity: high Total Dissolved Solids (TDS: 8,000 to 30,000 mg/L), recalcitrant Chemical Oxygen Demand (COD: 1,200 to 4,000 mg/L), high color index (1,000 to 3,500 Pt-Co units), strong alkaline pH (8.5 to 11.5), and massive concentrations of monovalent and divalent inorganic salts, primarily Sodium Chloride (_N_ _a_ _C_ _l_) and Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4).

Driven by stringent environmental regulations issued by regulatory bodies such as the Central Pollution Control Board (CPCB) and State Pollution Control Boards (SPCB) in industrial clusters like Tirupur, Surat, and Ahmedabad, textile manufacturers must achieve **Zero Liquid Discharge (ZLD)**. A ZLD system ensures that no liquid stream leaves the boundary limit of the plant; 95% to 98% of the effluent is recovered as high-purity condensate/permeate for process reuse, while the remaining dissolved inorganic solids are crystallized and recovered as dry salt cakes.

This engineering guide presents the process thermodynamic logic, mechanical design codes (ASME, TEMA, API), membrane integration, thermal evaporator sizing, and metallurgical selection rules required to execute reliable, non-scaling, energy-efficient Textile ZLD plants.

* * *

## 1\. Effluent Characterization & Process Architecture

### 1.1 Textile Dyeing Effluent Profile

Textile effluents exhibit distinct chemical challenges compared to municipal or conventional chemical industry streams:

- **Refractory Organics & Dyes:** Complex synthetic dye structures (azo, reactive, phthalocyanine, anthraquinone) paired with leveling agents, surfactants, and PVA sizing chemicals.
- **Inorganic Salt Loading:** Heavy usage of _N_ _a_ _C_ _l_ or _N_ _a_ 2 _S_ _O_ 4 as exhausting agents during reactive dyeing to force dye uptake onto cotton fibers.
- **Scaling Species:** Presence of Calcium (_C_ _a_ 2+), Magnesium (_M_ _g_ 2+), Hardness, Silica (_S_ _i_ _O_ 2), and trace heavy metal ions.

| Raw Effluent Parameter | Typical Raw Dyeing Stream | Equalized Post-Biological Effluent |
| --- | --- | --- |
| **pH** | 8.5−11.5 | 7.0−7.5 |
| **Total Dissolved Solids (TDS)** | 10,000−25,000 mg/L | 9,500−24,000 mg/L |
| **Chemical Oxygen Demand (COD)** | 1,500−3,500 mg/L | 150−350 mg/L |
| **Biological Oxygen Demand (BOD5)** | 400−1,000 mg/L | <20 mg/L |
| **Color (Pt-Co Units)** | 1,200−3,000 | 150−450 |
| **Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4)** | 3,000−8,000 mg/L | 3,000−8,000 mg/L |
| **Sodium Chloride (_N_ _a_ _C_ _l_)** | 5,000−15,000 mg/L | 5,000−15,000 mg/L |
| **Total Hardness (as _C_ _a_ _C_ _O_ 3)** | 300−800 mg/L | <50 mg/L (post-softening) |

```
                                  TEXTILE EFFLUENT ZLD PROCESS FLOWSHEET

  +-----------------+     +-------------------+     +--------------------+     +-------------------+
  | Raw Textile     | --> | Equalization &    | --> | Extended Aeration/ | --> | Advanced Oxidation|
  | Dyeing Effluent |     | Neutralization    |     | MBR Biological     |     | Fenton / O3       |
  +-----------------+     +-------------------+     +--------------------+     +-------------------+
                                                                                     |
                                                                                     v
  +-----------------+     +-------------------+     +--------------------+     +-------------------+
  | Purified Water  | <-- | Primary / High    | <-- | Softening & Ultra- | <-- | Color Separation  |
  | Reuse in Dyebath|     | Pressure RO (HPRO)|     | filtration (UF)    |     | Nanofiltration(NF)|
  +-----------------+     +-------------------+     +--------------------+     +-------------------+
                                    |                                                |
                              RO Reject (6-9% TDS)                               Dye Concentrates
                                    v                                                v
                          +-------------------+                            +-------------------+
                          | Thermal MEE       |                            | Sludge Dewatering |
                          | Evaporator System |                            | Filter Press      |
                          +-------------------+                            +-------------------+
                                    |
                            Concentrated Brine (28-32% TDS)
                                    v
                          +-------------------+
                          | Crystallizer /    | ----> Recovered Pure Salt (Na₂SO₄     / $NaCl$)
                          | ATFD Solid Dryer  |
                          +-------------------+
```

* * *

## 2\. Advanced Pre-Treatment & Color Removal Dynamics

### 2.1 Biological Treatment & Membrane Bioreactors (MBR)

Raw textile effluent undergoes screening, oil/grease removal, and pH adjustment before entering an Extended Aeration Activated Sludge system or Membrane Bioreactor (MBR). Submerged MBR systems utilize flat-sheet or hollow-fiber PVDF membranes with 0.04μm pore size to eliminate Suspended Solids (_T_ _S_ _S_ <1 mg/L) and reduce biodegradable COD by >90%.

### 2.2 Advanced Oxidation Processes (AOP) for Color & Recalcitrant COD

Refractory non-biodegradable dye compounds interfere with RO membrane performance through severe organic fouling. Advanced Oxidation Processes generate highly reactive Hydroxyl Radicals (· _O_ _H_, _E_ 0=2.80 V) to cleave chromophoric double bonds (_C_ = _C_, _N_ = _N_ azo linkages):

#### Fenton Oxidation Reactions:

_F_ _e_ 2++_H_ 2_O_ 2→ _F_ _e_ 3++· _O_ _H_ + _O_ _H_ −· _O_ _H_ +Dye Chromophore→Oxidized Intermediates→ _C_ _O_ 2+_H_ 2 _O_

The reaction requires strict pH maintenance at _p_ _H_ =3.0−3.5. Post-reaction neutralization with _N_ _a_ _O_ _H_ to _p_ _H_ =7.0−7.5 precipitates ferric hydroxide _F_ _e_( _O_ _H_)3 floc, carrying down residual suspended organics. Alternatively, catalytic ozonation (_O_ 3 dosage: 30−60 mg/L) achieves complete decolorization without generating chemical hydroxide sludge.

* * *

## 3\. High-Salinity RO Reject Treatment & High-Recovery Membranes

To minimize high-CAPEX, high-OPEX thermal evaporation, the biological and decolorized effluent must be concentrated to maximum osmotic limits via membrane processes.

```
       MEMBRANE CONCENTRATION SEQUENCE & OSMOTIC PRESSURE RISE

   Effluent Feed (TDS: 10,000 mg/L)
       │
       ▼
 ┌───────────┐    Permeate (TDS < 150 mg/L) ──► To Process Reuse
 │ Primary RO│ ─── (75% Water Recovery @ 35 bar)
 └─────┬─────┘
       │ Primary Reject (TDS: 40,000 mg/L)
       ▼
 ┌───────────┐    Permeate (TDS < 300 mg/L) ──► To Process Reuse
 │ High-Press│ ─── (50% Recovery @ 80 bar)
 │ RO (HPRO) │
 └─────┬─────┘
       │ HPRO Reject (TDS: 80,000 mg/L)
       ▼
 ┌───────────┐    Permeate (TDS < 500 mg/L) ──► To Process Reuse
 │ Disc Tube │ ─── (30% Recovery @ 120 bar)
 │ RO (DTRO) │
 └─────┬─────┘
       │ Final RO Reject Brine (TDS: 110,000 mg/L = 11% w/w)
       ▼
   To Thermal Multi-Effect Evaporator (MEE)
```

### 3.1 Osmotic Pressure Sizing Calculations

The theoretical osmotic pressure (Π) of concentrated saline effluent is calculated via the van 't Hoff equation modified for ionic activity:

Π=φ·∑(_i_ _j_·_C_ _j_)· _R_· _T_

Where:

- φ = Osmotic activity coefficient (≈0.92−0.95 for sodium salts)
- _i_ _j_ = van 't Hoff dissociation factor (_i_ =2 for _N_ _a_ _C_ _l_, _i_ =3 for _N_ _a_ 2 _S_ _O_ 4)
- _C_ _j_ = Molar concentration of species _j_ (mol/L)
- _R_ = Universal gas constant (0.08314 L·bar/mol·K)
- _T_ = Absolute temperature (K)

At an RO reject concentration of 80,000 mg/L (8% w/w) dominated by _N_ _a_ _C_ _l_, the operating osmotic pressure reaches:

Π=0.93·(2·80 g/L58.44 g/mol)·0.08314·303.15≈64.1 bar

Including hydraulic friction losses and flux driving gradient (Δ _P_ −ΔΠ≥15 bar), High-Pressure RO (HPRO) and Disc Tube RO (DTRO) systems operate at working pressure limits of 80 to 120 bar.

* * *

## 4\. Fractional Salt Recovery: Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4) vs. Sodium Chloride (_N_ _a_ _C_ _l_)

A major economic handicap of basic ZLD plants is the generation of mixed, contaminated hazardous salt cake containing both _N_ _a_ _C_ _l_ and _N_ _a_ 2 _S_ _O_ 4. Mixed salt cannot be reused in textile dyeing and must be sent to expensive hazardous waste landfills. Fractional Salt Crystallization solves this by yielding high-purity, reusable industrial salts.

```
       SOLUBILITY CURVES OF SODIUM SULFATE vs SODIUM CHLORIDE

  Solubility
 (g / 100g H2O)
      70 ┬                                         / Na2SO4 (Anhydrous)
         │                                       /
      60 ┼                                     /
         │                                   /
      50 ┼                                 /
         │                               /
      40 ┼-----------------------------/--------- NaCl (Flat slope: ~36-39g)
         │                           /  |
      30 ┼                         /    | (Transition Point: 32.4°C)
         │                       /      |
      20 ┼                     /        |
         │                   /          |
      10 ┼                 / (Glauber's Salt: Na2SO4·10H2O)
         │               /              |
       0 ┴──────────────┴───────────────┴────────────────────────────
         0             10              32.4          50            100
                                 Temperature (°C)
```

### 4.1 Thermodynamic Differential & Separation Logic

1. **Nanofiltration (NF) Salt Separation:** Loose NF membranes (MWCO 300 - 500 Da) exhibit high rejection toward divalent sulfate ions (_R_ _S_ _O_ 42−>98%) while allowing monovalent chloride ions (_R_ _C_ _l_ −<15%) to pass freely into the permeate.

   - **NF Permeate:** Rich in _N_ _a_ _C_ _l_, virtually zero sulfate.
   - **NF Concentrate:** Highly concentrated in _N_ _a_ 2 _S_ _O_ 4.

2. **Chill Crystallization of Sodium Sulfate (Glauber's Salt):** Sodium sulfate exhibits an extreme temperature-dependent solubility curve. At 32.4°C, it undergoes a phase transition from decahydrate (_N_ _a_ 2 _S_ _O_ 4·10_H_ 2 _O_, Glauber's salt) to anhydrous form (_N_ _a_ 2 _S_ _O_ 4). By cooling the sulfate-rich stream down to 5°C−10°C in a surface crystallizer:
_N_ _a_ 2 _S_ _O_ 4( _a_ _q_)+10_H_ 2 _O_ 5°C⟶ _N_ _a_ 2 _S_ _O_ 4·10_H_ 2 _O_ ↓
Glauber's salt crystallizes rapidly due to steep solubility drop, while residual _N_ _a_ _C_ _l_ remains fully dissolved.
3. **Evaporative Crystallization of Sodium Chloride:** _N_ _a_ _C_ _l_ solubility remains virtually flat across 20°C to 100°C (35.7 g/100g _H_ 2 _O_ at 20°C vs 39.1 g/100g _H_ 2 _O_ at 100°C). Therefore, _N_ _a_ _C_ _l_ recovery requires pure water evaporation in a forced circulation evaporative crystallizer.

* * *

## 5\. Thermal Concentration & Evaporation System (MEE + ATFD)

When RO concentration limits are reached (_T_ _D_ _S_ ≈70,000−110,000 mg/L), thermal processes evaporate the remaining water to achieve final crystallization.

```
       QUINTUPLE EFFECT FALLING FILM + FORCED CIRCULATION MEE ARCHITECTURE

   Feed Brine
       │
       ▼
 ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐
 │ 1st Effect│ ──► │ 2nd Effect│ ──► │ 3rd Effect│ ──► │ 4th Effect│ ──► │ 5th Effect│
 │  (FFE)    │     │  (FFE)    │     │  (FFE)    │     │  (FCE)    │     │ (FC Cryst)│
 └─────┬─────┘     └─────┬─────┘     └─────┬─────┘     └─────┬─────┘     └─────┬─────┘
       │                 │                 │                 │                 │
  Steam (120°C)     Vapor (108°C)     Vapor (96°C)      Vapor (84°C)      Vapor (71°C)
       ▼                 ▼                 ▼                 ▼                 ▼
 ┌───────────────────────────────────────────────────────────────────────────────────┐
 │                            Process Condensate Header                              │ ──► Clean Reuse
 └───────────────────────────────────────────────────────────────────────────────────┘     (TDS < 30 mg/L)
                                                                                       │
                                                                                 Brine (300 g/L)
                                                                                       ▼
                                                                               ┌───────────────┐
                                                                               │ Agitated Thin │
                                                                               │ Film Dryer    │
                                                                               └───────┬───────┘
                                                                                       │
                                                                                       ▼
                                                                               Dry Salt Powder
                                                                               (Moisture < 5%)
```

### 5.1 Evaporator Selection Matrix: Falling Film vs. Forced Circulation

- **[Falling Film Evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator) ( [FFE](https://semcogroups.com/process/equipment/falling-film-evaporator)):** Deployed for early concentration stages (from 7% up to 16% TDS). Liquids flow as a thin film down inside vertical tubes. FFE provides extremely high heat transfer coefficients (_U_ =1,800−2,800 W/m2·K) with low temperature driving forces (Δ _T_ =4−7°C), minimizing thermal stress.
- **[Forced Circulation Evaporators](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (FCE):** Deployed when brine concentration exceeds 16% TDS up to saturation (28−32% w/w). High axial flow circulation pumps maintain tube velocities between 2.0 and 3.0 m/s. Boiling inside tubes is completely suppressed by hydrostatic head pressure; flash evaporation occurs exclusively inside the flash separator chamber, preventing tube scaling.

### 5.2 [Agitated Thin Film Dryer](https://semcogroups.com/process/equipment/atfd) (ATFD) Solid Recovery

The ATFD represents the absolute final stage of ZLD. Concentrated slurry (30−35% w/w solids) from the crystallizer separator is fed into the ATFD top inlet.

```
       AGITATED THIN FILM DRYER (ATFD) MECHANICAL DETAIL

                         Vapor Outlet to Condenser
                                  ▲
                                  │
                          ┌───────┴───────┐
                          |  Vapor Hood   |
                          └───────┬───────┘
                     ┌────────────┴────────────┐
                     │   Internal Feed Nozzle  │
                     └────────────┬────────────┘
        Driven Motor              │
          ┌─────┐                 ▼
          │ MOD │ ────── Feed Inlet Slurry (30% Solids)
          └──┬──┘       │                  │
             │          │  ┌────────────┐  │  Steam / Hot Thermal Oil
             ▼          │  │ Scraper    │  │  Heating Jacket (150°C)
       ┌───────────┐    │  │ Blade      │  │    │
       │ Rotating  │    ▼  │            │  ▼    ▼
       │ Shaft /   │ ══════╡ ║        ║ ╞══════▓▓▓▓▓▓▓▓
       │ Rotor     │       │ ║        ║ │      ▓ Heating
       │ Assembly  │ ══════╡ ║        ║ ╞══════▓ Jacket
       └───────────┘    ▲  │            │  ▲    ▲
                        │  │ Scraper    │  │    │
                        │  │ Blade      │  │  Steam Condensate Drain
                        │  └────────────┘  │
                        └─────────┬────────┘
                                  │
                                  ▼
                         Dry Salt Powder Discharge
                         (Moisture < 3-5% w/w)
```

#### Mechanical Working Mechanism:

A central rotor equipped with hinged or fixed scraper blades rotates at tip speeds of 6 to 12 m/s. The blades continuously clear a liquid/sludge film of 0.5 to 2.0 mm thickness against the steam-jacketed inner shell wall.

- **Zone 1 (Liquid Phase):** Pre-heating and flash evaporation of liquid.
- **Zone 2 (Pasty/Slurry Phase):** Violent mechanical shearing breaks up viscous gel structures.
- **Zone 3 (Powder Phase):** Scrapers crush dried crust into free-flowing salt granules (<5% moisture), discharging through a bottom rotary airlock valve.

* * *

Pulse jet bag filter for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Zero%20Liquid%20Discharge%20Systems%20for%20Textile%20%26%20Dyeing%20Unit%20Effl) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Zero%20Liquid%20Discharge%20Systems%20for%20Textile%20%26%20Dyeing%20Unit%20Effluents%3A%20Engineering%20G.)

## 6\. Mechanical & Process Design Parameters (ASME, TEMA, API)

Executing robust ZLD hardware requires adherence to international [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel), heat exchanger, and tank codes.

```
          ASME SEC VIII DIV 1 SEPARATOR SHELL MECHANICAL STRESSING

                         P (Internal Pressure)
                           │   │   │   │
                           ▼   ▼   ▼   ▼
               ┌───────────────────────────────┐
               │                               │
       t_min   │   Inside Radius R             │  Hoop Stress S_h
      ├───────┤│◄─────────────────────────────►│ ◄==============►
               │                               │
               └───────────────────────────────┘
                               ▲
                               │
                        Corrosion Allowance C_a (3.0 mm)
```

### 6.1 ASME Section VIII, Division 1 Pressure Vessel Design

All evaporator shell bodies, vapor-liquid separators, and flash vessels operating under pressure or full vacuum (0.08 bar absolute) must be designed per ASME Code Section VIII, Div 1.

#### Shell Wall Thickness Formula (Under Internal Pressure):

_t_ _m_ _i_ _n_=_P_· _R__S_· _E_ −0.6· _P_+_C_ _a_

Where:

- _t_ _m_ _i_ _n_ = Minimum required shell thickness (mm)
- _P_ = Internal design pressure (MPa) (typically 0.35 MPa gauge or full vacuum)
- _R_ = Inside radius of shell (mm)
- _S_ = Maximum allowable stress value of metallurgy (MPa) (e.g., 175 MPa for Duplex 2205 at 100°C)
- _E_ = Joint efficiency factor (1.0 for 100% Radiographic Testing / RT-1)
- _C_ _a_ = Corrosion allowance (3.0 mm minimum for aggressive high-chloride ZLD brine)

#### Vacuum Design Considerations:

Evaporator bodies working under vacuum must be checked for circumferential buckling stress per ASME Sec VIII Div 1 UG-28, incorporating external stiffening rings where shell length-to-diameter ratio _L_/_D_ _o_>3.0.

### 6.2 Vapor-Liquid Separator Sizing: Souders-Brown Equation

Entrainment of brine droplets into distillate streams degrades distillate quality (_T_ _D_ _S_ >100 mg/L). Vapor separators are sized based on maximum allowable vapor velocity (_v_ _m_ _a_ _x_) using the Souders-Brown correlation:

_v_ _m_ _a_ _x_=_K_ _S_ _B_·√ρ_L_−ρ_V_ρ_V_

Where:

- _v_ _m_ _a_ _x_ = Maximum allowable superficial vapor velocity (m/s)
- ρ_L_ = Liquid brine density (≈1,200 kg/m3)
- ρ_V_ = Water vapor density at operating pressure (kg/m3)
- _K_ _S_ _B_ = Empirical vapor-liquid separation factor (m/s)

  - Without demister pad: _K_ _S_ _B_=0.035−0.048 m/s
  - With structured SS316L / Titanium demister pad (150 mm thickness, mesh density 140 kg/m3): _K_ _S_ _B_=0.107 m/s

Vessel Cross-Sectional Area (_A_ _v_) is sized via:

_A_ _v_=_V__v_ _a_ _p_ _o_ _r__v_ _a_ _c_ _t_ _u_ _a_ _l_where _v_ _a_ _c_ _t_ _u_ _a_ _l_≤0.75·_v_ _m_ _a_ _x_

### 6.3 TEMA Class R & C Standards for Shell & Tube Exchangers

Heat exchangers in [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator) units must conform to **TEMA (Tubular Exchanger Manufacturers Association)** standards:

- **TEMA Class R:** Heavy-duty specification for severe industrial processing conditions.
- **Exchanger Types:** TEMA Type **BEM** (Fixed Tubesheet) for low temperature differentials; TEMA Type **BEU** (U-Tube) or **AKT** (Floating Head) for high thermal expansion differentials between shell and tubes.
- **Tube Expansion:** Tubes are strength-welded to tubesheets followed by two-groove mechanical expansion to prevent chloride leakage into distillate loops.

* * *

## 7\. Sizing Equations & Thermodynamic / Mass Balance Logic

### 7.1 Global Mass & Solid Balance Sizing Logic

For an incoming RO reject flow rate _m__f_ _e_ _e_ _d_ (kg/h) with solute mass fraction _X_ _f_ _e_ _e_ _d_:

_m__f_ _e_ _e_ _d_=_m__d_ _i_ _s_ _t_ _i_ _l_ _l_ _a_ _t_ _e_+_m__s_ _l_ _u_ _d_ _g_ _e_

_m__f_ _e_ _e_ _d_·_X_ _f_ _e_ _e_ _d_=_m__s_ _l_ _u_ _d_ _g_ _e_·_X_ _s_ _l_ _u_ _d_ _g_ _e_

Total Required Evaporative Capacity (_m__e_ _v_ _a_ _p_, kg/h):

_m__e_ _v_ _a_ _p_=_m__f_ _e_ _e_ _d_(1−_X_ _f_ _e_ _e_ _d__X_ _s_ _l_ _u_ _d_ _g_ _e_)

### 7.2 Boiling Point Elevation (BPE) Quantification

Boiling Point Elevation (Δ_T_ _B_ _P_ _E_) represents the rise in boiling temperature of saline brine over pure water at identical pressure. BPE reduces the effective temperature driving force across evaporator effects.

_B_ _P_ _E_ = _i_·_K_ _b_· _m_·γ±

Where _K_ _b_=0.512°C·kg/mol, _m_ is brine molality, and γ± is the mean ionic activity coefficient.

For high-salinity textile brine approaching saturation (28% w/w_N_ _a_ _C_ _l_ \+ _N_ _a_ 2 _S_ _O_ 4), empirical BPE equations are applied:

_B_ _P_ _E_ =0.58·_C_ _T_ _D_ _S_+0.0032·_C_ 2_T_ _D_ _S_

_(where _C_ _T_ _D_ _S_ is expressed as weight percentage salt)._

At 28% TDS, _B_ _P_ _E_ ≈8.7°C.

### 7.3 Heat Exchanger Surface Area Calculation

The heat transfer area (_A_ _i_, m2) for effect _i_ is calculated using the Logarithmic Mean Temperature Difference (LMTD) corrected for BPE and hydrostatic head losses:

Δ_T_ _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_, _i_=(_T_ _s_ _t_ _e_ _a_ _m_, _i_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _i_)− _B_ _P_ _E_ _i_−Δ_T_ _h_ _y_ _d_ _r_ _o_ _s_ _t_ _a_ _t_ _i_ _c_

_Q_ _i_=_m__e_ _v_ _a_ _p_, _i_·λ_v_, _i_

_A_ _i_=_Q_ _i__U_ _i_·Δ_T_ _e_ _f_ _f_ _e_ _c_ _t_ _i_ _v_ _e_, _i_

Where:

- _Q_ _i_ = Thermal duty of effect _i_ (kW)
- λ_v_, _i_ = Latent heat of vaporization at effect pressure (kJ/kg)
- _U_ _i_ = Overall heat transfer coefficient (W/m2·K)

* * *

## 8\. Metallurgical Selection & Corrosion Control Matrix

High chloride content (_C_ _l_ −>30,000 mg/L), elevated temperatures (>80°C), and low pH variations create extreme Pitting Corrosion, Crevice Corrosion, and Stress Corrosion Cracking (SCC) risks.

### 8.1 Pitting Resistance Equivalent Number (PREN)

Material selection is governed by the alloy PREN rating:

_P_ _R_ _E_ _N_ =% _C_ _r_ +3.3(% _M_ _o_ +0.5% _W_)+16(% _N_)

Materials with _P_ _R_ _E_ _N_ >40 are immune to pitting in hot, concentrated textile brine environments.

```
       PREN SPECTRUM & METALLURGY APPLICATION RANGES

   PREN Value
      50 ┬                                                   Titanium Gr 2 / Hastelloy C-276
         │                                                   (Immune to Hot NaCl Brine)
      42 ┼─────────────────────────────────────────────────  Super Duplex 2507 (PREN ~43)
         │                                                   (Ideal for FCE & ATFD Shells)
      35 ┼─────────────────────────────────                  Duplex 2205 (PREN ~35)
         │                                                   (Low Temp MEE & RO Reject Lines)
      25 ┼─────────────────                                  SS316L (PREN ~25)
         │                                                   (Clean Distillate & Soft Water)
      18 ┼─                                                  SS304L (PREN ~18) - (Unsuitable for Brine)
         ┴─────────────────────────────────────────────────────────────────────────────────
```

### 8.2 Comprehensive ZLD Metallurgy Selection Table

| Process Stage / Equipment | Operating Temp (°C) | Chloride Level (mg/L) | Recommended Metallurgy | Standard Designation | Rationale & Corrosion Limits |
| --- | --- | --- | --- | --- | --- |
| **Biological & Softening** | 25−40 | <5,000 | SS304L / SS316L | UNS S30403 / S31603 | Low chloride; standard pitting resistance adequate. |
| **High-Pressure RO Piping** | 25−45 | 20,000−45,000 | Duplex 2205 | UNS S31803 / EN 1.4462 | Excellent high-pressure fatigue strength and SCC resistance. |
| **MEE Effect 1 & 2 (Steam side)** | 90−110 | 45,000−90,000 | Duplex 2205 / Super Duplex 2507 | UNS S32750 / EN 1.4410 | High temperature requires _P_ _R_ _E_ _N_ >40 to prevent localized pitting. |
| **FCE Crystallizer Tubes** | 70−95 | Saturated (>150,000) | Titanium Grade 2 / Hastelloy C-276 | ASTM B338 Gr 2 / UNS N10276 | Complete immunity to zero-oxygen chloride pitting attack. |
| **ATFD Inner Shell & Rotor** | 100−140 | Wet Salt Slurry | Super Duplex 2507 / Hastelloy C-276 | UNS S32750 / UNS N10276 | Extreme mechanical erosion-corrosion resistance against salt crystals. |
| **Process Condensate Piping** | 40−85 | <50 | SS316L | UNS S31603 | Distillate is non-corrosive; low carbon prevents intergranular corrosion. |

* * *

## 9\. Comparative Analysis Selection Matrices

### 9.1 Solid Recovery Technologies: ATFD vs. Spray Dryer vs. Filter Press + Dryer

| Parameter | Agitated Thin Film Dryer (ATFD) | Industrial Spray Dryer | Chamber Filter Press + Rotary Dryer |
| --- | --- | --- | --- |
| **Feed Consistency** | Concentrated slurry (30−45% TDS) | Low-viscosity liquid (20−30% TDS) | High solid slurry (15−25% TDS) |
| **Thermal Efficiency** | **High** (1.1−1.3 kg steam / kg H2O evap) | **Low** (Hot air heating; high stack loss) | **Moderate** (Mechanical dewatering first) |
| **Footprint Requirements** | **Compact** (Vertical cylindrical shell) | **Extremely Large** (Tall spray tower) | **Large** (Horizontal press + rotary drum) |
| **Mechanical Complexity** | **Moderate** (Rotating internal blade drive) | **High** (High-speed atomizer nozzle/disc) | **High** (Hydraulic cake discharge + handling) |
| **Final Moisture Content** | **<3−5% w/w** | <2−4% w/w | 12−20% w/w |
| **CAPEX Evaluation** | Benchmark baseline (1.0×) | High (1.6×) | Moderate (1.2×) |
| **OPEX Evaluation** | **Lowest** (Direct steam jacket utilization) | High (Electrical heater / Gas burner) | Moderate (High labor + filter cloth replacement) |

### 9.2 Salt Recovery Strategies: Mixed Salt ATFD vs. Fractional Crystallization

| Evaluation Factor | Bulk Mixed Salt ATFD Drying | Fractional Crystallization (_N_ _a_ 2 _S_ _O_ 4 \+ _N_ _a_ _C_ _l_) |
| --- | --- | --- |
| **Product Output** | Mixed contaminated salt cake | Clean _N_ _a_ 2 _S_ _O_ 4 (>98%) & _N_ _a_ _C_ _l_ (>97%) |
| **Reusability in Textile Dyeing** | **Zero** (Unusable in dye bath) | **100% Reuse** (Direct substitute for virgin salt) |
| **Environmental Hazard** | Classed as Hazardous Solid Waste | Marketable Industrial By-product |
| **Disposal Cost / Revenue** | High OPEX liability ($120−$200 / ton landfill fee) | Revenue generator / Zero landfill cost |
| **System CAPEX** | Baseline (1.0×) | Higher (1.45× due to NF + Chill Crystallizer) |
| **Payback Period** | Long (>6 years) | **Short (2.1−2.8 years via salt saving)** |

* * *

## 10\. Real-World Engineering Case Study: 1,000 m³/day (1 MLD) Textile ZLD Plant

To illustrate design principles, we evaluate an operational 1,000 m3/day (1 MLD) Zero Liquid Discharge system located in an industrial textile dyeing park.

### 10.1 Feed Effluent Specifications

Daily Flow Rate _Q_ =1,000 m3/day=41.67 m3/h

- **TDS:** 14,500 mg/L (1.45% w/w)
- **Total Chloride (_C_ _l_ −):** 5,200 mg/L
- **Total Sulfate (_S_ _O_ 2−4):** 3,800 mg/L
- **COD:** 1,850 mg/L
- **Color:** 1,800 Pt-Co units

```
       1,000 m³/day TEXTILE ZLD MASS BALANCE SNAPSHOT

   Raw Effluent: 1,000 m³/day (TDS: 14,500 mg/L)
       │
       ▼
 ┌─────────────────────────┐
 │ Pre-Treatment & MBR     │ ──► Sludge Discharge (1.2 tons/day)
 └───────────┬─────────────┘
             │ 995 m³/day
             ▼
 ┌─────────────────────────┐
 │ NF Salt Separation      │ ──► NF Concentrate (180 m³/day, High Na2SO4) ──► Chill Crystallizer
 └───────────┬─────────────┘                                                    │
             │ NF Permeate (815 m³/day, High NaCl)                              ▼
             ▼                                                          Pure Na2SO4 Salt
 ┌─────────────────────────┐                                            (4.8 tons/day)
 │ Primary + HPRO Systems  │ ──► Permeate Water: 845 m³/day (TDS < 150 mg/L) ──► Process Reuse
 └───────────┬─────────────┘
             │ HPRO Reject: 150 m³/day (TDS: 92,000 mg/L)
             ▼
 ┌─────────────────────────┐
 │ Quadruple Effect MEE    │ ──► Distillate Condensate: 136 m³/day (TDS < 30 mg/L)
 └───────────┬─────────────┘
             │ Concentrated Brine: 14 m³/day (TDS: 310,000 mg/L)
             ▼
 ┌─────────────────────────┐
 │ ATFD Crystallizer Unit  │ ──► Distillate Condensate: 9.6 m³/day
 └───────────┬─────────────┘
             │
             ▼
   Pure NaCl Salt Powder: 9.2 tons/day (Moisture 3.8%)
```

### 10.2 Stage-by-Stage Performance & Water Mass Balance

| Unit Operation | Water Inlet (m³/day) | Water Recovered (m³/day) | Reject Slurry (m³/day) | Stream Output TDS (mg/L) | Recovery Efficiency (%) |
| --- | --- | --- | --- | --- | --- |
| **MBR + AOP Treatment** | 1,000 | 995 | 5 (Sludge) | 14,400 | 99.5% |
| **NF Salt Fractionation** | 995 | 815 (Permeate) | 180 (Concentrate) | 11,200 (Perm)/28,900 (Conc) | N/A (Separation) |
| **Primary & High Press RO** | 815 | 665 | 150 | 120 (Perm)/92,000 (Rej) | 81.6% |
| **Chill Crystallizer (_N_ _a_ 2 _S_ _O_ 4)** | 180 | 165 (Mother liq) | 4.8 t/d (Salt) | N/A | Yields 98.6% pure Glauber's salt |
| **Quadruple Effect MEE** | 150 | 136 | 14 | <30 (Dist)/310,000 (Brine) | 90.67% |
| **ATFD Solid Dryer** | 14 | 9.6 | 9.2 t/d (Salt) | <25 (Dist)/>960,000 (Solid) | 100% ZLD achieved |
| **TOTAL PLANT OVERALL** | **1,000** | **975.6** | **14.0 t/d Salt** | **<120 Combined Reuse** | **97.56% Water Recovery** |

### 10.3 Utility & Energy Consumption Breakdown

```
       SPECIFIC ENERGY CONSUMPTION (kWh / m³ Clean Water Recovered)

   Energy (kWh/m³)
      35 ┬
         │                                                      ATFD Dryer
      30 ┼                                                      (Thermal Steam)
         │
      25 ┼                                  MEE Evaporator
         │                                  (Steam Thermal)
      20 ┼
         │
      15 ┼
         │              HPRO / DTRO
      10 ┼              (High Press Pump)
         │  Primary RO
       5 ┼  (Booster)
         │  ┌───────┐   ┌───────┐           ┌───────┐           ┌───────┐
       0 ┴──┴───────┴───┴───────┴───────────┴───────┴───────────┴───────┴──────
            Primary RO    HPRO Membrane       MEE Evaporator       ATFD Unit
```

- **Electrical Energy Consumption:**

  - MBR & Pre-treatment: 0.85 kWh/m3
  - High-Pressure RO (80 bar): 4.20 kWh/m3
  - MEE & ATFD Drive Motors / Pumps: 3.80 kWh/m3
  - **Total Specific Power Consumption:** **8.85 kWh per m3 of raw effluent treated**.

- **Thermal Energy (Steam) Consumption:**

  - Steam economy of Quadruple Effect MEE + TVR: **3.85 kg evaporation / kg steam**.
  - Steam consumption for MEE (136 m3/day evap): 35.3 tons/day saturated steam at 3.5 bar(g).
  - Steam consumption for ATFD (9.6 m3/day evap): 11.5 tons/day saturated steam at 5.0 bar(g).

* * *

## 11\. Conclusion & Engineering Best Practices

Designing a reliable Zero Liquid Discharge plant for textile dyeing unit effluents requires strict adherence to thermodynamic principles, metallurgical safeguards, and process sequence optimization:

1. **Prioritize Advanced Pre-Treatment:** Eliminate color and refractory organics using MBR and AOP (Fenton/Ozonation) before RO stages to avoid catastrophic membrane organic fouling.
2. **Maximize Membrane Concentration:** Deploy High-Pressure RO (HPRO/DTRO) up to 120 bar to push feed TDS to 90,000−110,000 mg/L, minimizing high-cost thermal evaporator sizing.
3. **Implement Fractional Salt Recovery:** Utilize Nanofiltration and Chill Crystallization to separate Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4) and Sodium Chloride (_N_ _a_ _C_ _l_), generating pure, reusable salt streams and eliminating hazardous landfill liabilities.
4. **Adhere to Code-Compliant Metallurgy:** Specify Super Duplex 2507 (_P_ _R_ _E_ _N_ >42) or Titanium Grade 2 for high-temperature crystallizer effects and ATFD components subject to hot, saturated chloride brines.
5. **Enforce ASME/TEMA Code Rigor:** Size [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) shells per ASME Sec VIII Div 1 with minimum 3.0 mm corrosion allowance, and size vapor-liquid separators via the Souders-Brown equation (_K_ _S_ _B_=0.107 m/s with demister) to maintain distillate purity below 30 mg/L TDS.

* * *

_For customized ZLD process engineering, thermal evaporator calculations, or equipment manufacturing specifications, contact the SEMCO Engineering Team._

## Frequently asked questions

Can salt be recovered from textile ZLD and reused?

Yes. With good pretreatment and nanofiltration to separate the salts, sodium sulphate and sodium chloride can be crystallised at quality good enough for reuse in dyeing, which offsets part of the ZLD running cost.

Why do textile ZLD evaporators foam?

Residual surfactants, softeners and dye auxiliaries lower surface tension. Larger vapour separators, antifoam dosing and better upstream organics removal reduce foaming.

What drives the operating cost of a textile ZLD plant?

Steam or power for evaporation is usually the largest cost, followed by chemicals, membranes and sludge disposal. Recovering more water in RO before evaporation cuts the thermal load.

Who manufactures pulse jet bag filter in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds pulse jet bag filter, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Textile ZLDDyeing EffluentRO Reject TreatmentSodium Sulfate RecoveryASME TEMA Design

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

[Zero liquid discharge (ZLD) plantsEffluent to reusable water and dry salts with MEE or MVR evaporators and ATFD.](https://semcogroups.com/process/technology/zero-liquid-discharge) [Pulse Jet Bag FilterView specifications and request a quote](https://semcogroups.com/process/equipment/bag-filter) [Multi-Effect Evaporator (MEE)View specifications and request a quote](https://semcogroups.com/process/equipment/multi-effect-evaporator) [Shell & Tube Heat ExchangersView specifications and request a quote](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger)

## Free tools for this topic

[ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator) [Pressure vessel thickness (ASME VIII-1)Shell and head thickness under internal pressure, corrosion allowance, plate selection and MAWP.](https://semcogroups.com/tools/pressure-vessel-thickness-calculator)

## Related Engineering Articles

- [ZLD Plant Proposals for Jodhpur, Pali and Balotra Textile Units](https://semcogroups.com/blog/zld-plant-proposal-jodhpur-pali-balotra-textile-units)
- [CETP Zero Liquid Discharge Design Standards for Industrial Parks](https://semcogroups.com/blog/zld-for-chemical-industrial-parks-common-effluent)
- [Stainless Steel 316L vs. Duplex 2205 for MEE & ZLD Evaporators](https://semcogroups.com/blog/stainless-steel-316l-vs-duplex-2205-for-mee)
- [FGD Blowdown Treatment & ZLD Engineering in Power Stations](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
- [Design Standards for ZLD Plants in India: Codes, Rules and Checks](https://semcogroups.com/blog/zld-plant-design-standards-codes-india)
- [Condensate Polishing and Boiler Feedwater Engineering for Sugar Mill Cogeneration Plants](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment)
- [Stripping Volatile Organic Compounds (VOCs) Prior to ZLD Treatment: A Comprehensive Engineering Guide](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment)

[Original page](https://semcogroups.com/blog/zld-for-textile-dyeing-industry-engineering-guide)
