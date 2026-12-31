[Back to all articles](https://semcogroups.com/blog)

Zero Liquid Discharge

# FGD Blowdown Treatment & ZLD Engineering in Power Stations

22 July 20269 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

SEMCO designs and builds this

[Forced Circulation Evaporator manufacturer in Pune, India](https://semcogroups.com/process/equipment/forced-circulation-evaporator)

Specifications, sizes we build, and a budget quote for your duty.

[View Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator)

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

1. [High-Level Process Overview & FGD Wastewater Dynamics](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#high-level-process-overview-fgd-wastewater-dynamics)
2. [Chemical Pretreatment & Heavy Metal Precipitation](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#chemical-pretreatment-heavy-metal-precipitation)
3. [Mechanical & Process Design Standards](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#mechanical-process-design-standards)
4. [Sizing Equations & Thermodynamic / Mass Balance Logic](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#sizing-equations-thermodynamic-mass-balance-logic)
5. [Comparative Technology Selection Matrix](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#comparative-technology-selection-matrix)
6. [Real-World Case Example: 2 x 660 MW Coal-Fired Thermal Power Station](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#real-world-case-example-2-x-660-mw-coal-fired-thermal-power-)
7. [Engineering Best Practices & Operational Golden Rules](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#engineering-best-practices-operational-golden-rules)
8. [Related Equipment & System Solutions](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#related-equipment-system-solutions)
9. [Frequently asked questions](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization#faq)

> **Executive Summary:** Wet Limestone-Gypsum Flue Gas Desulfurization (WFGD) systems in thermal coal-fired power stations generate highly corrosive, complex wastewater streams enriched with chlorides, fluorides, heavy metals (_H_ _g_, _A_ _s_, _S_ _e_, _C_ _d_, _P_ _b_), and dissolved scaling salts (_C_ _a_ _S_ _O_ 4, _M_ _g_ _S_ _O_ 4). Achieving [Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) (ZLD) requires a integrated process architecture—combining chemical precipitation, high-pressure membrane pre-concentration, thermal evaporation via forced circulation [Multi-Effect Evaporator](https://semcogroups.com/process/equipment/multi-effect-evaporator) (MEE) or [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR), and final solid recovery using Agitated Thin Film Dryers (ATFD) or crystallizers. This guide outlines the process thermodynamics, mechanical design codes (ASME VIII-1, TEMA Class R), metallurgical selection matrix, and sizing equations required for robust power plant ZLD engineering.

* * *

## 1\. High-Level Process Overview & FGD Wastewater Dynamics

In coal-fired power generation plants, Wet Flue Gas Desulfurization (WFGD) scrubbers capture sulfur dioxide (_S_ _O_ 2) emissions by scrubbing boiler flue gas with an aqueous limestone (_C_ _a_ _C_ _O_ 3) slurry. The primary chemical reaction producing commercial-grade synthetic gypsum is represented as:

SO2(g)+CaCO3(s)+12O2(g)+2H2O(l)⟶CaSO4·2H2O(s)↓+CO2(g)↑

As flue gas passes through the absorber tower, volatile halide species—primarily hydrogen chloride (_H_ _C_ _l_) and hydrogen fluoride (_H_ _F_)—and trace metals volatilized during coal combustion dissolve directly into the recirculating slurry loop.

```
Flue Gas + Limestone Slurry
            │
            ▼
 ┌──────────────────────┐
 │  WFGD Scrubber Loop  │ ──► Gypsum Cake (Dewatered)
 └──────────┬───────────┘
            │ Continuous Blowdown (12,000 - 20,000 mg/L Cl⁻)
            ▼
 ┌──────────────────────┐
 │ Heavy Metal Precip.  │ ──► Organosulfide / Lime / Ferric Dosing
 └──────────┬───────────┘
            │ Coagulated / Clarified Supernatant
            ▼
 ┌──────────────────────┐
 │ High-Pressure RO/EDR │ ──► Clean Permeate Water (Recycled)
 └──────────┬───────────┘
            │ Concentrated Brine (TDS > 80,000 mg/L)
            ▼
 ┌──────────────────────┐
 │ Forced-Circulation   │ ──► High-Purity Distillate
 │    MEE / MVR System  │
 └──────────┬───────────┘
            │ Concentrated Slurry (TDS > 300,000 mg/L)
            ▼
 ┌──────────────────────┐
 │ Crystallizer / ATFD  │ ──► Dry Mixed Salt Cake (< 5% Moisture)
 └──────────────────────┘
```

### The Chloride Limit Challenge

Chlorides (_C_ _l_ −) do not precipitate as gypsum; they accumulate continuously in the liquid phase. Unchecked chloride buildup causes severe localized corrosion, pitting, and Stress Corrosion Cracking (SCC) in the scrubber metallurgy. Scrubber absorber loops are traditionally operated with a upper chloride threshold limit:

- **SS316L Scrubbers:** _C_ _l_ −≤12,000 mg/L
- **Duplex 2205 Scrubbers:** _C_ _l_ −≤20,000 mg/L
- **Alloy 31 / Nickel-Alloy Scrubbers:** _C_ _l_ −≤40,000 mg/L

To maintain the chloride concentration below these material degradation thresholds, a continuous purge stream—termed **FGD Wastewater Blowdown**—must be bled from the scrubber system.

### Environmental Mandates & ZLD Necessity

FGD blowdown contains severe toxic contaminants including bioaccumulative heavy metals (_H_ _g_, _S_ _e_, _A_ _s_), fluorides, ammonia, and extremely high Total Dissolved Solids (TDS). Stringent regulations—such as the US EPA Steam Electric Power Generating Effluent Guidelines (ELGs) and Central Pollution Control Board (CPCB) ZLD mandates in Asia—prohibit direct discharge into water bodies. Consequently, power station utilities must install complete Zero Liquid Discharge (ZLD) process trains to achieve 100% water recovery and solid salt containment.

* * *

## 2\. Chemical Pretreatment & Heavy Metal Precipitation

Raw FGD blowdown exhibits a low pH (4.5−6.0), high turbidity, supersaturated calcium sulfate (_C_ _a_ _S_ _O_ 4), and soluble heavy metal complexes. Direct thermal evaporation of raw blowdown causes catastrophic scaling and corrosion. Pretreatment requires multi-stage physical-chemical treatment.

```
Raw FGD Blowdown
       │
       ▼
 ┌───────────┐    Lime (Ca(OH)₂) [pH 8.5–9.2]
 │ Tank 1    │ ◄── Desaturation & Mg(OH)₂ Precipitation
 └─────┬─────┘
       │
       ▼
 ┌───────────┐    TMT-15 / Organosulfide (SDTC)
 │ Tank 2    │ ◄── Mercury (Hg²⁺), Cadmium (Cd²⁺), Lead (Pb²⁺) Removal
 └─────┬─────┘
       │
       ▼
 ┌───────────┐    Ferric Chloride (FeCl₃) / Coagulant
 │ Tank 3    │ ◄── Arsenate (AsV) & Selenite (SeIV) Co-precipitation
 └─────┬─────┘
       │
       ▼
 ┌───────────┐    Polyelectrolyte (Anionic PAM)
 │ Tank 4    │ ◄── Flocculation & Agglomeration
 └─────┬─────┘
       │
       ▼
 ┌───────────┐
 │ Clarifier │ ──► Metal Hydroxide / Gypsum Slurry to Filter Press
 └─────┬─────┘
       │ Clarified Overflow
       ▼
  To High-Pressure RO / MEE Evaporator
```

### Reaction Chemistry & Dosing Regimens

#### 1\. Primary Desaturation & pH Neutralization

Hydrated lime (Ca(OH)2) is dosed to elevate pH to 8.5−9.2. This neutralizes residual acidity, precipitates soluble fluoride as insoluble calcium fluoride (CaF2), and precipitates magnesium as hydroxide:

Mg2++2OH−⟶Mg(OH)2↓(_K_ _s_ _p_=5.61×10−12)

Ca2++2F−⟶CaF2↓(_K_ _s_ _p_=3.45×10−11)

#### 2\. Organosulfide Heavy Metal Precipitation

Soluble mercury (Hg2+), cadmium (Cd2+), lead (Pb2+), and nickel (Ni2+) form stable complexes that do not precipitate cleanly as hydroxides. Dosing trimercapto-s-triazine trisodium salt (TMT-15) or Sodium Dimethyldithiocarbamate (SDTC) precipitates extremely insoluble metal organosulfides across a wide pH band (5−10):

Hg2++SDTC2−⟶Hg(SDTC)↓(_K_ _s_ _p_<10−50)

3Hg2++2TMT3−⟶Hg3(TMT)2↓

#### 3\. Arsenic & Selenium Co-Preprecipitation

Arsenic (primarily arsenate HAsO2−4) and Selenium (selenite SeO2−3) are coprecipitated by adding Ferric Chloride (FeCl3) at a dosage ratio of 4:1 to 10:1 Fe:As/Se. Amorphous ferric hydroxide precipitates scavenge oxyanions via surface complexation:

Fe3++3H2O⟶Fe(OH)3(s)+3H+

≡Fe-OH+HAsO2−4⟶≡Fe-HAsO−4+OH−

* * *

## 3\. Mechanical & Process Design Standards

Design of FGD ZLD equipment must strictly comply with international [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel), heat exchanger, and piping codes due to high thermal stresses, corrosive electrolytes, and high-pressure operations.

### Applicable Standards & Codes

| Equipment / System | Applicable Design Code | Key Mandatory Parameters |
| --- | --- | --- |
| **Evaporator Shells & Vapor Separators** | ASME BPVC Section VIII, Division 1 | Full vacuum to 3.5 bar(g), corrosion allowance ≥3.0 mm for non-lined vessels |
| **Tubular Heat Exchangers** | TEMA Class R (Severe Heavy Duty) | Removable bundle, fixed tube sheet design, min tube wall thickness BWG 16 (1.65 mm) |
| **Brine & Feed [Storage Tanks](https://semcogroups.com/process/equipment/storage-tank)** | API 650 / API 650 App. S | Welded duplex/austenitic tanks, mandatory anchor bolt design for wind/seismic |
| **Tank Venting & Relief** | API 2000 | Emergency venting sizing for outbreathing/inbreathing under thermal transience |
| **High-Chloride Piping** | ASME B31.3 Process Piping | Schedule 40S minimum, full penetration butt welds, 100% RT for alloy welds |
| **Recirculation Slurry Pumps** | Hydraulic Institute Standards (HIS) | Low-RPM (≤1450 RPM), mechanical seal with external flush plan 53B |

### Metallurgical Selection & Corrosion Metrics

In FGD evaporation systems, chloride concentration rises from 15,000 mg/L in feed up to 150,000−200,000 mg/L in the final crystallizer, while operating temperatures range between 55°C and 115°C. Alloys must be selected based on their **Pitting Resistance Equivalent Number (PREN)**:

PREN=%Cr+3.3(%Mo+0.5%W)+16(%N)

```
Chloride Concentration vs. Alloy Selection Matrix
========================================================================================
Chloride Level (mg/L)   Operating Temp (°C)   Recommended Alloy          PREN Index
----------------------------------------------------------------------------------------
< 3,000                 < 60                  Stainless Steel 304L       ~ 19
3,000 - 15,000          < 80                  Stainless Steel 316L       ~ 25
15,000 - 45,000         < 95                  Duplex 2205 (UNS S31803)   ~ 35
45,000 - 90,000         < 105                 Super Duplex 2507          ~ 43
90,000 - 150,000        < 115                 Alloy 31 / Nickel C-276    ~ 47 - 68
> 150,000 / Slurry      > 115                 Titanium Grade 2 / 12      > 75
========================================================================================
```

> \[!CRITICAL\]
> **Crevice Corrosion & SCC Threshold:** Standard austenitic stainless steels (304L, 316L) suffer immediate stress corrosion cracking (SCC) when chloride levels exceed 10,000 mg/L at temperatures above 60°C. For high-chloride [Multi-Effect Evaporator (MEE)](https://semcogroups.com/process/equipment/multi-effect-evaporator) and [Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) units handling FGD brine, **Hastelloy C-276 (UNS N10276)** or **Titanium Grade 2** must be specified for heat exchanger tubes and vapor separation chambers.

* * *

Forced circulation evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20FGD%20Blowdown%20Treatment%20%26%20ZLD%20Engineering%20in%20Power%20Stations) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20FGD%20Blowdown%20Treatment%20%26%20ZLD%20Engineering%20in%20Power%20Stations.)

## 4\. Sizing Equations & Thermodynamic / Mass Balance Logic

### 1\. Overall Mass & Solute Balance

For an _N_-stage evaporation train receiving feed mass flow _m__F_ with solute concentration _C_ _F_:

_m__F_=_m__D_+_m__B_

_m__F_·_C_ _F_=_m__B_·_C_ _B_⇒Concentration Factor ( _C_ _F_)=_C_ _B__C_ _F_=_m__F__m__B_

Where _m__D_ is total distillate vapor mass flow rate, and _m__B_ is concentrated blowdown brine stream flow rate.

### 2\. Boiling Point Elevation (BPE) & Activity Coefficients

In high-TDS FGD brines containing mixed electrolytes (_N_ _a_ _C_ _l_, _C_ _a_ _C_ _l_ 2, _M_ _g_ _C_ _l_ 2, _C_ _a_ _S_ _O_ 4), boiling point elevation (Δ_T_ BPE) reduces the available temperature driving force across evaporator effects. Using Bromley-Pitzer electrolyte thermodynamics:

Δ_T_ BPE= _i_·_K_ _b_· _m_·γ±

Where:

- _i_ = van 't Hoff dissociation factor
- _K_ _b_ = ebullioscopic constant of water (0.512^°C·kg/mol)
- _m_ = total molality of dissolved ionic species (mol/kg)
- γ± = mean ionic activity coefficient of the multi-electrolyte mixture

For an FGD brine at 120,000 mg/L _C_ _l_ − concentration (_T_ _D_ _S_ ≈210,000 mg/L), measured Δ_T_ BPE ranges from **9.5°C to 14.2°C**.

```
    Effective Temperature Driving Force Profile across Evaporator Tube Wall

    Steam Temp (T_steam) ───────┐
                                │ ◄── Gross ΔT
                                ├── Hot Fluid Boundary Layer
                                │
    Boiling Temp (T_boil)  ─────┼─── Boiling Point Elevation (ΔT_BPE)
                                │
                                ├── Hydrostatic Head Loss (ΔT_hydro)
                                │
    Effective Vapor (T_vap) ────┴─── Net Driving Force (ΔT_net)
```

### 3\. Evaporator Heat Transfer & Surface Sizing

Net temperature driving force (Δ_T_ net, _k_) for effect _k_ is expressed as:

Δ_T_ net, _k_=_T_ steam, _k_−_T_ boil, _k_−Δ_T_ BPE, _k_−Δ_T_ hydrostatic, _k_−Δ_T_ losses

The total required heat exchanger surface area (_A_ _k_) for effect _k_ transferring duty _Q_ _k_ is calculated by:

_Q_ _k_=_m__V_, _k_·λ_v_, _k_=_U_ _k_·_A_ _k_·Δ_T_ net, _k_⇒_A_ _k_=_m__V_, _k_·λ_v_, _k__U_ _k_·Δ_T_ net, _k_

Where:

- _m__V_, _k_ = rate of vapor generated in effect _k_ (kg/s)
- λ_v_, _k_ = latent heat of vaporization (kJ/kg)
- _U_ _k_ = overall heat transfer coefficient (W/m2·K)

Typical overall heat transfer coefficients (_U_) for FGD brine units:

- **[Falling Film Evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) (clean brine):** _U_ =1,800−2,400 W/m2·K
- **[Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (high TDS/scaling):** _U_ =1,200−1,700 W/m2·K
- **Agitated Thin Film Dryer (pasty solid phase):** _U_ =600−950 W/m2·K

### 4\. Fluid Dynamics & Scale Suppression in Forced Circulation

To prevent calcium sulfate (_C_ _a_ _S_ _O_ 4) gypsum scaling on heat transfer surfaces during concentration above solubility limits, boiling inside tubes must be completely suppressed by maintaining hydrostatic overpressure and high fluid velocities:

_v_ tube=4_V_π_D_ 2_i__N_ tubes≥2.2−2.8 m/s

Wall shear stress (τ_w_) required to prevent wall attachment of precipitating crystals:

τ_w_=18 _f_·ρ·_v_ 2tube≥18 Pa

Where _f_ is Darcy friction factor and ρ is brine density (≈1,180−1,250 kg/m3).

* * *

## 5\. Comparative Technology Selection Matrix

```
       Technology Selection Matrix for FGD Blowdown ZLD Plants
       =======================================================

      [ Option A ]                   [ Option B ]                  [ Option C ]
 Thermal MEE + ATFD             MVR Evaporator + MVR           High-Pressure RO +
 (Forced Circulation)              Crystallizer                MEE + Spray Dryer
```

| Evaluation Parameter | Option A: Thermal MEE + ATFD | Option B: MVR Evaporator + Crystallizer | Option C: HPRO + MEE + Spray Dryer |
| --- | --- | --- | --- |
| **Primary Energy Source** | Low-Pressure Steam (2.0−3.5 bar(a)) | Electrical Energy (Centrifugal Fan / Compressor) | Electrical + High-Pressure Steam / Natural Gas |
| **Specific Thermal Energy** | 0.22−0.30 kg steam / kg water | Zero steam requirement (steady-state) | 0.15−0.20 kg steam / kg water |
| **Specific Electrical Energy** | 8−14 kWh / m3 feed | 22−32 kWh / m3 feed | 18−25 kWh / m3 feed |
| **Max Feed Chloride Limit** | >120,000 mg/L _C_ _l_ − | >150,000 mg/L _C_ _l_ − | Membrane restricted to <40,000 mg/L _C_ _l_ − |
| **Scaling / Fouling Vulnerability** | Very Low (Forced circulation velocity >2.4 m/s) | Moderate (Low Δ _T_ requires precise MVR control) | High membrane fouling risk; high atomizer wear |
| **Tube Metallurgy** | Hastelloy C-276 / Duplex 2205 | Titanium Grade 2 / Hastelloy C-276 | SS316L (Membranes) / Titanium (Evaporator) |
| **Relative CAPEX** | 1.0 (Baseline) | 1.35 - 1.45 | 1.15 - 1.25 |
| **Relative OPEX** | 1.0 (High steam cost) | 0.55 - 0.65 (Where power is economical) | 0.75 - 0.85 |
| **Operational Turndown** | 40%−110% | 60%−100% | 50%−100% |

* * *

## 6\. Real-World Case Example: 2 x 660 MW Coal-Fired Thermal Power Station

### Plant Background & Design Criteria

A 2×660 MW supercritical coal-fired power station operating a wet limestone-gypsum scrubber was mandated by environmental authorities to achieve Zero Liquid Discharge. The raw FGD blowdown exhibited extreme scaling potential, fluctuating chloride levels, and heavy metal concentrations.

```
+-----------------------------------------------------------------------------------+
|                        DESIGN INLET BLOWDOWN WATER QUALITY                        |
+---------------------------------------------------+-------------------------------+
| Parameter                                         | Value                         |
+---------------------------------------------------+-------------------------------+
| Raw FGD Blowdown Flow Rate                        | 45.0 m³/h (1,080 m³/day)      |
| pH Range                                          | 5.2 - 5.8                     |
| Total Dissolved Solids (TDS)                      | 34,500 mg/L                   |
| Chloride (Cl⁻)                                    | 18,200 mg/L                   |
| Sulfate (SO₄²⁻)                                   | 7,400 mg/L                    |
| Calcium (Ca²⁺)                                    | 3,100 mg/L                    |
| Magnesium (Mg²⁺)                                  | 1,950 mg/L                    |
| Total Suspended Solids (TSS)                      | 1.5 wt% (Gypsum/Fly ash)      |
| Mercury (Hg²⁺)                                    | 2.4 mg/L                      |
| Arsenic (As)                                      | 0.85 mg/L                     |
| Selenium (Se)                                     | 3.10 mg/L                     |
+---------------------------------------------------+-------------------------------+
```

### Installed ZLD System Architecture

```
 Raw Blowdown (45 m³/h)
         │
         ▼
 ┌────────────────────────────────────────┐
 │ 1. Primary Clarification & Softening   │ ◄── Lime, SDTC, FeCl₃, PAM Dosing
 └──────────────────┬─────────────────────┘
                    │ Precipitated Sludge to Filter Press (2.8 t/h wet cake)
                    ▼ Supernatant (43.2 m³/h)
 ┌────────────────────────────────────────┐
 │ 2. High-Pressure RO (HPRO) Unit        │ ──► Permeate Recycled (23.5 m³/h, TDS < 200 mg/L)
 └──────────────────┬─────────────────────┘
                    │ HPRO Brine (19.7 m³/h, TDS = 72,000 mg/L)
                    ▼
 ┌────────────────────────────────────────┐
 │ 3. 3-Effect Forced Circulation MEE     │ ──► Condensate Recycled (17.1 m³/h, TDS < 30 mg/L)
 └──────────────────┬─────────────────────┘
                    │ MEE Concentrated Slurry (2.6 m³/h, TDS = 310,000 mg/L)
                    ▼
 ┌────────────────────────────────────────┐
 │ 4. Agitated Thin Film Dryer (ATFD)     │ ──► Vapor Condensate Recycled (2.1 m³/h)
 └──────────────────┬─────────────────────┘
                    ▼
          Dry Solid Mixed Salt Cake (1.52 metric tons/hour, < 4% moisture)
```

### Measured Performance & Operational Data

```
+-----------------------------------------------------------------------------------+
|                        SYSTEM PERFORMANCE & ENERGY METRICS                        |
+---------------------------------------------------+-------------------------------+
| Performance Metric                                | Achieved Operational Value    |
+---------------------------------------------------+-------------------------------+
| Total Water Recovery Efficiency                   | 95.6%                         |
| Overall Distillate Quality (Combined)             | TDS < 35 mg/L, Cl⁻ < 8 mg/L   |
| Final Solid Salt Moisture Content (ATFD Outlet)   | 3.4 wt%                       |
| Heavy Metal Removal in Pretreatment               | Hg > 99.4%, As > 98.8%        |
| Steam Consumption (3-Effect MEE + ATFD)           | 0.34 kg steam / kg water evap |
| Total System Power Demand                         | 18.2 kWh / m³ feed            |
| MEE Heat Exchanger Tube Metallurgy                | Hastelloy C-276 (UNS N10276)  |
| Operating Unplanned Downtime (Annual)             | < 1.5% (Zero Scaling Failures)|
+---------------------------------------------------+-------------------------------+
```

* * *

## 7\. Engineering Best Practices & Operational Golden Rules

### 1\. Gypsum Seeding & Saturation Control

Maintain a **1.0−3.0 wt% gypsum crystal seed concentration** in the recirculation loop of the first forced circulation effect. Precipitating calcium sulfate will preferentially crystallize onto circulating slurry seeds rather than forming tenacious scale on heat exchanger tube walls.

### 2\. Shear Rate & Velocity Protection

Design forced circulation pump impellers for low shearing action (≤1150 RPM) with pipe velocities maintained strictly between **2.2 m/s and 2.8 m/s**. Velocity below 2.0 m/s permits salt settling and wall scaling, whereas velocity above 3.2 m/s causes severe erosion-corrosion on titanium and Hastelloy surfaces.

### 3\. Foaming & Organic Carryover Mitigation

Uncombusted coal organics and residual flocculants can cause severe foaming in evaporator flash chambers, leading to high TDS entrainment into condensate distillate. Install continuous **anti-foam [dosing systems](https://semcogroups.com/process/equipment/dosing-system) (silicone-free polyether-based)** and high-efficiency **mesh-type demisters** rated for ≥99.9% droplet capture down to 5μm.

### 4\. Corrosion Prevention during Shutdowns

Never leave high-chloride brine standing stagnant inside heat exchangers during plant trips or turnarounds. Implement automated **condensate flush cycles** managed by PLC/DCS logic to completely displace brine from tubes with hot distillate within 15 minutes of any feed pump trip.

* * *

## Related Equipment & System Solutions

- **[Multi-Effect Evaporator (MEE)](https://semcogroups.com/process/equipment/multi-effect-evaporator)** – Thermal evaporation systems engineered for high-TDS industrial wastewater streams.
- **[Agitated Thin Film Dryer (ATFD)](https://semcogroups.com/process/equipment/atfd)** – Continuous thermal drying technology for converting sticky sludges into dry powders.
- **[Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator)** – High-velocity evaporator designed to handle scaling liquids and high-solids slurries.
- **[Agitated Thin Film Evaporator (ATFE)](https://semcogroups.com/process/equipment/atfe)** – High-efficiency concentrated evaporation equipment for heat-sensitive and viscous applications.

## Frequently asked questions

Who manufactures forced circulation evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds forced circulation evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:FGD BlowdownZero Liquid DischargeHeavy Metal PrecipitationMulti-Effect EvaporatorCrystallizationPower Plant Wastewater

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

[Zero liquid discharge (ZLD) plantsEffluent to reusable water and dry salts with MEE or MVR evaporators and ATFD.](https://semcogroups.com/process/technology/zero-liquid-discharge) [Forced Circulation EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/forced-circulation-evaporator) [Multi-Effect Evaporator (MEE)View specifications and request a quote](https://semcogroups.com/process/equipment/multi-effect-evaporator) [CrystalliserView specifications and request a quote](https://semcogroups.com/process/equipment/crystalliser)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator)

## Related Engineering Articles

- [CETP Zero Liquid Discharge Design Standards for Industrial Parks](https://semcogroups.com/blog/zld-for-chemical-industrial-parks-common-effluent)
- [Power Cuts at Process Plants: Safe Shutdown and Restart Guide](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors)
- [ZLD Plant Proposals for Jodhpur, Pali and Balotra Textile Units](https://semcogroups.com/blog/zld-plant-proposal-jodhpur-pali-balotra-textile-units)
- [Customized MEE & ATFD Systems for Fine & Specialty Chemicals](https://semcogroups.com/blog/zld-for-specialty-chemical-manufacturing-plants)
- [Evaporative Treatment of High-Silica Industrial Wastewater](https://semcogroups.com/blog/evaporative-treatment-high-silica-wastewater)
- [Stripping Volatile Organic Compounds (VOCs) Prior to ZLD Treatment: A Comprehensive Engineering Guide](https://semcogroups.com/blog/stripping-vocs-prior-zld-treatment)

[Original page](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
