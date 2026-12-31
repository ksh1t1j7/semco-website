[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# High-Pressure Stripping & Evaporation Systems for Petrochemical Effluent & Sour Water Treatment

22 July 202614 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In this article

1. [Process Overview & Contaminant Thermodynamics](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#process-overview-contaminant-thermodynamics)
2. [Mechanical & Process Design Parameters](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#mechanical-process-design-parameters)
3. [Sizing Equations & Thermodynamic / Mass Balance Logic](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#sizing-equations-thermodynamic-mass-balance-logic)
4. [Comparative Analysis Matrix](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#comparative-analysis-matrix)
5. [Anti-Fouling Additives & Polymerization Mitigation Chemistry](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#anti-fouling-additives-polymerization-mitigation-chemistry)
6. [Heavy Metallurgy & Corrosion Resistance Matrix](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#heavy-metallurgy-corrosion-resistance-matrix)
7. [Real-World Case Example & Performance Data](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#real-world-case-example-performance-data)
8. [Conclusion & Engineering Best Practices](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries#conclusion-engineering-best-practices)

Petrochemical refining and olefin cracker operations produce complex aqueous waste streams containing toxic, corrosive, and volatile organic/inorganic contaminants. Chief among these streams are **Sour Water** (laden with hydrogen sulfide H2S, ammonia NH3, and ammonium hydrosulfide NH4HS), **Phenolic Spent Caustic & Process Effluents** (containing phenol, cresols, and xylenols), and hydrocarbon condensate mixtures rich in **Benzene, Toluene, Ethylbenzene, and Xylene (BTEX)**.

Treating these streams requires integrated **High-Pressure Sour Water Strippers (SWS)**, **Aromatic Extraction/Stripping Columns**, and **High-Pressure Evaporation Systems**. Design of these units must balance thermodynamics (vapor-liquid equilibrium, ion dissociation), severe scaling and fouling kinetics (coking, polymerization, salt precipitation), and extreme metallurgical corrosion regimes (wet H2S cracking, chloride stress corrosion cracking, ammonium chloride salt deposition).

* * *

## 1\. Process Overview & Contaminant Thermodynamics

### 1.1 Sour Water Chemistry & Dissociation Dynamics

Sour water originates from steam injection in hydroprocessing, catalytic cracking (FCC), coking, and crude distillation overheads. H2S and NH3 dissolve in water to establish dynamic electrolytic equilibria:

H2S (aq)⇌H++HS−⇌2H++S2−

NH3 (aq)+H2O⇌NH+4+OH−

H2O⇌H++OH−

At neutral pH (~7.0), H2S and NH3 neutralize each other to form ammonium hydrosulfide (NH4HS):

NH3 (aq)+H2S (aq)⇌NH+4+HS−

The partial pressures of H2S (_p_ H2S) and NH3 (_p_ NH3) above the liquid phase are governed by temperature-dependent Henry's Law constants modified by ionic activity coefficients (γ_i_):

_p_ H2S=_H_ H2S·\[H2S (molecular)\]

_p_ NH3=_H_ NH3·\[NH3 (molecular)\]

Because only non-ionized species (H2S (aq) and NH3 (aq)) exert vapor pressure, stripping performance is intensely sensitive to temperature and pH:

- **Low pH (< 5.0):** Drives equilibrium toward un-ionized H2S, allowing rapid stripping of H2S at moderate temperatures, but locks NH3 into the liquid phase as NH+4.
- **High pH (> 10.0):** Converts all NH+4 to volatile NH3 (aq), allowing rapid ammonia stripping, but retains sulfide as non-volatile HS−.
- **Dual-Stage vs Single-Stage Stripping:** Single-stage strippers operate at near-neutral pH (8.0–9.5) and high temperatures (120°C−150°C under high pressure) to strip both H2S and NH3 overhead simultaneously. Dual-stage systems separate the gases sequentially: an acidic first column strips pure H2S overhead (feed for Sulfur Recovery Units - SRU), followed by a basic second column stripping high-purity NH3 overhead.

* * *

### 1.2 Phenol & Benzene Stripping Thermodynamics

Aromatic hydrocarbons present distinct physical challenges:

1. **Benzene (BTEX Fraction):** Exhibits high volatility but low water solubility. Stripping is mass-transfer limited in the liquid phase (_K_ _L_ _a_). At elevated operating pressures (3.0−6.0 bar(g)), steam distillation strips BTEX efficiently into overhead vapor condensates, where phase separation yields a water-immiscible hydrocarbon condensate layer.

2. **Phenolic Compounds:** Phenol (C6H5OH) possesses a high normal boiling point (181.7°C) and forms hydrogen bonds with water. The vapor-liquid equilibrium relative volatility (αphenol/water) is close to or less than 1.0 at atmospheric pressure, making direct steam stripping energy-intensive.

To strip phenol without massive steam consumption, high-pressure, high-temperature thermal stripping (_T_ >160°C, _P_ >6 bar(g)) or a solvent extraction step (e.g., using methyl isobutyl ketone - MIBK or isopropyl ether - IPE) prior to high-pressure concentration is required.


αphenol/water=_y_ phenol/_x_ phenol_y_ water/_x_ water=γphenol_P_ satphenol_P_ system

* * *

## 2\. Mechanical & Process Design Parameters

Designing high-pressure strippers and evaporators handling petrochemical waste requires compliance with rigorous international codes to ensure structural integrity and operational safety under corrosive, high-energy conditions.

```
                              [ FEED PREHEAT EXCHANGER ]
                                          │
                                          ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         HIGH-PRESSURE DEGASSER / SEPARATOR                       │
│                             (API 650 / ASME Sec VIII)                            │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                      HIGH-PRESSURE SOUR WATER STRIPPER COLUMN                     │
│                  (Operating Pressure: 4.5 - 7.5 bar(g), T: 145-165°C)            │
│                 ASME Sec VIII Div 1 & 2 / NACE MR0175 / TEMA Class R              │
│                                                                                  │
│   ┌───────────────────────────┐                ┌─────────────────────────────┐   │
│   │ Overhead Acid Gas Outlet  │                │ Reboiler Thermal System     │   │
│   │ (H2S, NH3, Benzene Vapor) │                │ (Forced Circulation / TEMA) │   │
│   └─────────────┬─────────────┘                └──────────────┬──────────────┘   │
└─────────────────┼─────────────────────────────────────────────┼──────────────────┘
                  │                                             │
                  ▼                                             ▼
┌───────────────────────────────────┐         ┌────────────────────────────────────┐
│      OVERHEAD PARTIAL CONDENSER   │         │    HIGH-PRESSURE EVAPORATOR FEED  │
│  (Titanium Gr. 2 / Hastelloy C276)│         │     (Concentrated Phenolic Bottoms)│
└───────────────────────────────────┘         └─────────────────┬──────────────────┘
                                                                │
                                                                ▼
                                              ┌────────────────────────────────────┐
                                              │ FORCED CIRCULATION EVAPORATOR      │
                                              │ (Duplex 2205 / Hastelloy C276)     │
                                              └────────────────────────────────────┘
```

### 2.1 Code Compliance & Mechanical Standards

| Equipment / Aspect | Design Standard / Code | Mandatory Design Requirements |
| --- | --- | --- |
| **[Pressure Vessels](https://semcogroups.com/process/equipment/pressure-vessel)** | ASME Section VIII, Div 1 & Div 2 | Full radiography (RT-1), Joint Efficiency _E_ =1.0, PWHT (Post-Weld Heat Treatment) for wet H2S service regardless of wall thickness. |
| **Shell & Tube Exchangers** | TEMA Class R (Refinery Service) | Minimum shell thickness 9.5 mm, removable bundle design, double tubesheet configurations for hazardous fluids, flow-induced vibration analysis per TEMA RCB-4. |
| **Sour Service Metallurgy** | NACE MR0175 / ISO 15156 | Hardness restriction ≤22 HRC for carbon/low-alloy steels; strict nickel-chromium alloy limits to prevent Sulfide Stress Cracking (SSC). |
| **Venting & Pressure Relief** | API 520 / API 521 / API 2000 | Emergency pressure relief valve (PRV) sizing for external pool fire, [reboiler](https://semcogroups.com/process/equipment/reboiler) tube rupture, and thermal expansion; rupture disc combinations for toxic H2S. |
| **Storage & Feed Buffer Tanks** | API 650 / API 620 | Internal floating roofs with inert gas (N2) blanketing to prevent oxidative polymerization of phenolics and dienes. |

* * *

### 2.2 Column Internal Selection & Hydrodynamics

High-pressure strippers operating with sour water and phenolic mixtures are subject to severe foaming and fouling.

1. **Tray Columns vs. Packed Columns:**


   - **Valve Trays (Heavy-Duty Mass Transfer):** Fixed or caged valve trays (e.g., Koch-Glitsch Type V-1 or VG-10) are preferred over random or structured packing in fouled sour water service. Tray spacing is specified at ≥600 mm (24 inches) to facilitate hydro-jetting maintenance and mitigate froth entrapment.
   - **Packing (High NTU / Low Pressure Drop):** High-efficiency structured packing (e.g., Mellapak 250Y in Hastelloy C-276) is reserved strictly for non-fouling secondary ammonia fractionation columns equipped with upstream oil separation.

2. **Downcomer Design & Weeping Prevention:**


   - Downcomer sizing must ensure a clear liquid residence time ≥5 seconds to prevent vapor entrainment in foaming phenolic liquids.
   - Fractional hole area is maintained between 8%−10% of active tray area to prevent weeping at low-turn-down operation (50% design flow).

* * *

## 3\. Sizing Equations & Thermodynamic / Mass Balance Logic

### 3.1 Stripping Column Mass Transfer & Height Calculation

The required height of the active mass-transfer section (_H_ column) is calculated using the **Number of Transfer Units (NTU)** and **Height of a Transfer Unit (HTU)** approach:

_H_ column=NTUOG×HTUOG

Where HTUOG is governed by the individual gas-phase (_K_ _G_ _a_) and liquid-phase (_K_ _L_ _a_) mass transfer coefficients:

HTUOG=_G__K_ OG _a_·_A_ cross

1_K_ OG=1_K_ _G_+_m__K_ _L_

Here:

- _G_ = Vapor molar flow rate (kmol/h)
- _A_ cross = Column cross-sectional area (m2)
- _m_ = Slope of the vapor-liquid equilibrium curve (_y_ ∗= _m_· _x_)
- _K_ OG = Overall mass transfer coefficient based on gas phase (kmol/(m2·h·unit mole fraction))

For dilute components with a linear VLE relationship and a constant stripping factor _S_ =_m_· _G__L_ (where _L_ is the liquid molar flow rate):

NTUOG=_S__S_ −1ln\[(_x_ in−_y_ in/ _m__x_ out−_y_ in/ _m_)(1−1_S_)+1_S_\]

* * *

### 3.2 High-Pressure Evaporator Thermal Sizing & Boiling Point Elevation

In high-pressure [forced circulation evaporators](https://semcogroups.com/process/equipment/forced-circulation-evaporator) concentrating phenolic and inorganic petrochemical waste, the overall heat duty (_Q_) determines the heating surface area (_A_ evap):

_Q_ = _U_·_A_ evap·Δ_T_ eff

The effective temperature driving force (Δ_T_ eff) accounts for the system operating pressure and Boiling Point Elevation (BPE):

Δ_T_ eff=_T_ heating steam−(_T_ boiling, pure water @ _P_+BPE+Δ_T_ hydrostatic)

The **Boiling Point Elevation (BPE)** for concentrated multi-component petrochemical waste is computed via Dühring’s rule or the empirical Raoult-electrolyte hybrid relation:

BPE= _i_·_K_ _b_·_m_ solute+∑φ_j_·_x_ _j_·_T_ 2sat(Δ_H_ vap_R_)−1

Where:

- _i_ = Van 't Hoff dissociation factor for dissolved salts (NaCl,Na2SO4,NH4Cl)
- _K_ _b_ = Ebullioscopic constant of water (0.512°C·kg/mol)
- _m_ solute = Molality of dissolved solids (mol/kg)
- _x_ _j_,φ_j_ = Mole fraction and activity coefficient of heavy organic constituents (phenols, glycol streams)

#### Tube-Side Heat Transfer Coefficient (_h_ _i_) for Forced Circulation Heat Exchangers:

Using the Sieder-Tate correlation for turbulent flow inside heat exchanger tubes (_R_ _e_ >10,000):

_N_ _u_ =_h_ _i_·_d_ _i__k_=0.027· _R_ _e_ 0.8· _P_ _r_ 1/3·(μμ_w_)0.14

To eliminate tube-side bulk boiling (which accelerates organic coking and salt scaling), liquid flow velocity inside tubes is maintained between 2.2 m/s and 3.5 m/s, with an overhead backpressure control valve maintaining liquid pressure above its bubble point until it flashes inside the vapor separator vessel.

* * *

## 4\. Comparative Analysis Matrix

Evaluating technology options for stripping and concentrating high-solids, high-volatility petrochemical waste streams:

| Design / Operational Parameter | Single-Stage High-Pressure Sour Water Stripper | Dual-Stage Acid/Base Sour Water Stripper | High-Pressure Forced Circulation Evaporator | [Multi-Effect Evaporator](https://semcogroups.com/process/equipment/multi-effect-evaporator) ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) with MVR |
| --- | --- | --- | --- | --- |
| **Primary Operating Pressure** | 4.5−7.5 bar(g) | Col 1: 5.0 bar(g) / Col 2: 2.0 bar(g) | 3.0−6.0 bar(g) | 0.2−2.0 bar(a) |
| **Operating Temperature Range** | 145°C−165°C | Col 1: 140°C / Col 2: 120°C | 135°C−160°C | 60°C−110°C |
| **Target Contaminants Removed** | H2S, NH3, BTEX | Separate streams of pure H2S and NH3 | Concentrated Phenols, Non-volatile COD, Dissolved Salts | TDS, Heavy organics concentration |
| **Overhead Vapor Treatment** | Thermal Oxidizer / SRU Acid Gas Feed | SRU (H2S) & Ammonia Incinerator / Scrubbing | High-pressure vapor heat recovery to preheaters | [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) |
| **Fouling Risk Level** | Moderate to High (Polymerization of Dienes) | Low to Moderate | Extremely High (Phenolic Coking / Salt Precipitation) | High (Precipitation on Heating Tubes) |
| **Best-Suited Metallurgy** | Carbon Steel + SS316L / Monel 400 | SS316L / Titanium Grade 2 | Duplex 2205 / Hastelloy C-276 | Duplex 2205 / Titanium Gr. 2 |
| **Steam Demand (kg steam / kg feed)** | 0.15−0.22 | 0.25−0.35 | 0.20−0.30 | 0.03−0.08 (Low CAPEX vs MVR OPEX) |

* * *

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20High-Pressure%20Stripping%20%26%20Evaporation%20Systems%20for%20Petrochemi) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20High-Pressure%20Stripping%20%26%20Evaporation%20Systems%20for%20Petrochemical%20Effluent%20%26%20Sour%20.)

## 5\. Anti-Fouling Additives & Polymerization Mitigation Chemistry

High-pressure strippers and evaporators handling petrochemical wastewater suffer from severe fouling driven by heat-induced chemical reactions:

```
                            [ PETROCHEMICAL FEEDSTREAM ]
                                          │
                   ┌──────────────────────┴──────────────────────┐
                   │                                             │
                   ▼                                             ▼
     [ REACTION 1: DIENE POLYMERIZATION ]         [ REACTION 2: PHENOL CONDENSATION ]
      Conjugated Dienes + Oxygen/Peroxides         Phenols + Aldehydes (Heat/Acid Catalyzed)
                   │                                             │
                   ▼                                             ▼
       Vapor-Phase Poly-Dienes                        Resinous Heavy Tar & Coking
                   │                                             │
                   └──────────────────────┬──────────────────────┘
                                          │
                                          ▼
                         [ MITIGATION & ADDITIVE DOSING ]
                         ├─ Free-Radical Inhibitors (TBC / Hydroquinone)
                         ├─ High-Temp Dispersants (Sulfonated Polymers)
                         └─ Antifoam Agents (Polydimethylsiloxane / Polyethers)
```

### 5.1 Fouling Mechanisms

1. **Free-Radical Diene Polymerization:** Unsaturated hydrocarbons (cyclopentadiene, butadiene, styrene) present in refinery wastewater undergo thermal polymerization at temperatures exceeding 110°C. In the presence of trace dissolved oxygen (>50 ppb), peroxides form, accelerating gum formation on column trays and reboiler tube surfaces.
2. **Phenolic Resin Condensation:** At elevated temperatures (>140°C) and under acidic or basic catalytic conditions, phenols react with aldehydes or ketones to form insoluble, sticky Bakelite-type resin deposits that coat evaporator heating surfaces.
3. **Ammonium Chloride (NH4Cl) & Carbonate Scaling:** In upper tray zones of stripping columns, localized cooling can trigger vapor-phase sublimation or liquid crystallization:

NH3 (g)+HCl (g)⇌NH4Cl (s)

Ca2++2HCO−3Δ⟶CaCO3 (s)+CO2 (g)+H2O

* * *

### 5.2 Chemical Mitigation Programs

To maintain continuous run lengths (>24 months), chemical injection systems must be engineered directly into the feed and reboiler loops:

| Additive Type | Active Chemical Formulations | Injection Location | Action Mechanism | Dosing Rate |
| --- | --- | --- | --- | --- |
| **Free-Radical Polymerization Inhibitor** | 4-tert-Butylcatechol (TBC), Nitroxide radicals (TEMPO derivatives), Hydroquinone monomethyl ether (MEHQ) | Raw feed pump suction, overhead return line | Scavenges alkyl and peroxyl radicals, terminating polymer chain growth. | 5−25 ppm |
| **High-Temperature Organic Dispersant** | Polyisobutylene succinimide (PIBSI), Sulfonated alkyl-aromatic polymers | Reboiler liquid recirculation line | Surrounds micro-particles of insoluble gums, preventing agglomeration and adhesion to hot metal walls. | 15−50 ppm |
| **Antifoam Agent** | High-molecular-weight Polyether polyols, Polydimethylsiloxane (PDMS) emulsions | Stripper column feed tray, Evaporator flash vessel | Reduces surface film elasticity, rupturing gas-liquid froth bubbles. | 1−5 ppm |
| **Scale Inhibitor & Crystal Modifier** | Acrylic acid-maleic acid copolymers, Organophosphonates (EDTMP) | High-pressure evaporator loop | Chelates divalent cations (Ca2+,Mg2+) and distorts salt crystal lattices. | 10−30 ppm |

* * *

## 6\. Heavy Metallurgy & Corrosion Resistance Matrix

The combination of wet H2S, cyanides (HCN), ammonia, chlorides, carbon dioxide (CO2), organic acids, and elevated temperatures creates one of the most aggressive corrosion environments in the process industries.

```
                              [ CORROSION REGIME MAP ]
                                          │
       ┌──────────────────────────────────┼──────────────────────────────────┐
       │                                  │                                  │
       ▼                                  ▼                                  ▼
[ WET H2S / NH4HS REGIME ]       [ CHLORIDE / ACID REGIME ]        [ HIGH-TEMP PHENOL REGIME ]
  - Sulfide Stress Cracking        - Chloride SCC (300 SS)           - Naphthenic / Phenolic Erosion
  - HIC / SOHIC Damage             - Pitting & Crevice Corrosion     - High-Velocity Wall Thinning
       │                                  │                                  │
       ▼                                  ▼                                  ▼
  METALLURGY:                        METALLURGY:                        METALLURGY:
  Carbon Steel (HIC Tested)          Duplex 2205 / 2507                 Duplex 2205
  Monel 400 (Top Column Zone)        Hastelloy C-276 / Titanium Gr 2    Hastelloy C-276
```

### 6.1 Degradation Mechanisms

1. **Sulfide Stress Cracking (SSC) & Hydrogen Induced Cracking (HIC):** Aqueous H2S reacts with steel to form iron sulfide (_F_ _e_ _S_) and atomic hydrogen (_H_ 0). Atomic hydrogen diffuses into the steel lattice, recombining into molecular hydrogen (_H_ 2) at internal voids, causing blistering, HIC, and catastrophic brittle fracture under stress.
2. **Ammonium Hydrosulfide (NH4HS) Erosion-Corrosion:** High concentration NH4HS (>8 wt%) at fluid velocities above 6.0 m/s strips protective iron sulfide films, leading to severe localized wall thinning in piping elbows, reboiler return lines, and tray downcomers.
3. **Chloride Stress Corrosion Cracking (Cl-SCC):** Standard austenitic stainless steels (SS304L, SS316L) suffer rapid transgranular cracking in the presence of chlorides (>50 ppm) at temperatures above 60°C.

* * *

### 6.2 Metallurgical Selection Guide

PREN=%Cr+3.3(%Mo+0.5%W)+16(%N)

| Alloy Grade | UNS Number | Nominal Composition | PREN | Recommended Operational Limit & Service Compatibility |
| --- | --- | --- | --- | --- |
| **Carbon Steel (HIC-Tested)** | K03006 / K03011 (A106-B / A516-70) | Fe−C−Mn (PWHT Required, Hardness <22 HRC) | N/A | Bottom section of stripper columns where H2S concentration is low and temperature is high (>130°C). Subject to 3.0 mm Corrosion Allowance. |
| **SS316L** | S31603 | 17Cr−12Ni−2.5Mo | ∼25 | Low-chloride (<50 ppm), low-temperature sour water service. Prone to Cl-SCC above 60°C. |
| **Duplex 2205** | S31803 / S32205 | 22Cr−5Ni−3Mo−0.18N | ≥35 | Excellent for High-Pressure Evaporator shells, tubes, and stripper mid-sections. Immune to Cl-SCC up to 150°C; high resistance to NH4HS velocity erosion (<10 m/s). |
| **Super Duplex 2507** | S32750 | 25Cr−7Ni−4Mo−0.27N | ≥42 | High-salinity phenolic waste concentration, high-velocity forced circulation pump impellers, and flash separator inlets. |
| **Hastelloy C-276** | N10276 | 57Ni−16Cr−16Mo−4W | ≥68 | Heat exchanger tubes in acidic phenolic strippers, overhead partial condensers handling wet H2S+HCl+NH3 mixtures. Outstanding resistance to pitting and crevice corrosion. |
| **Titanium Grade 2** | R50400 | Unalloyed Ti | N/A | Top trays and overhead condenser tubes of sour water strippers. Completely immune to wet H2S and chlorides. **Strict Limitation:** Vulnerable to anhydrous hydrogen embrittlement if dry H2S is present without water. |
| **Monel 400** | N04400 | 67Ni−30Cu | N/A | Stripper overhead column cladding and tray components handling high NH3 / H2S vapor phase without oxidizing agents. |

* * *

## 7\. Real-World Case Example & Performance Data

### 7.1 Plant Configuration & Operational Design Basis

A major ethylene cracking and refinery complex installed an integrated High-Pressure Sour Water Stripper (SWS) coupled with a High-Pressure Forced Circulation Evaporator system to process 50 m3/h of mixed phenolic spent caustic condensate and sour wash water.

#### Raw Wastewater Feed Characteristics:

- **Flow Rate:** 50,000 kg/h (50 m3/h)
- **Operating Temperature:** 40°C
- **Hydrogen Sulfide (H2S):** 8,500 mg/L
- **Free Ammonia (NH3):** 6,200 mg/L
- **Phenols (Total):** 3,400 mg/L
- **Benzene / BTEX:** 850 mg/L
- **Total Dissolved Solids (TDS):** 18,500 mg/L (NaCl,Na2SO4)
- **Chemical Oxygen Demand (COD):** 42,000 mg/L

* * *

### 7.2 Unit Performance & Mass Balance Results

The treatment configuration comprised:

1. **High-Pressure SWS Column:** 40 Valve Trays, operating at 5.5 bar(g) top pressure, 158°C bottom reboiler temperature. Metallurgy: Duplex 2205 shell cladding with Titanium Grade 2 overhead condenser tubes.
2. **High-Pressure Forced Circulation Evaporator:** Operating at 4.0 bar(g), steam heated at 170°C (7.5 bar(g) saturated steam). Metallurgy: Solid Hastelloy C-276 tube bundle, Duplex 2205 vapor separator.

```
+-----------------------------------------------------------------------------------+
|                        PROCESS MASS BALANCE FLOWSCHEME                            |
+-----------------------------------------------------------------------------------+

 FEED WATER (50 m3/h)
 H2S: 8500 mg/L | NH3: 6200 mg/L | Phenol: 3400 mg/L | BTEX: 850 mg/L
                         │
                         ▼
        ┌──────────────────────────────────┐
        │  HIGH-PRESSURE SWS COLUMN        │ ◄── Reboiler Steam (168°C)
        │  (5.5 bar(g), 158°C Bottoms)     │
        └────────────────┬─────────────────┘
                         │
        ┌────────────────┴────────────────────────┐
        │                                         │
        ▼ OVERHEAD ACID GAS VAPOR                 ▼ STRIPPED BOTTOMS EFFLUENT
  H2S: 99.7% Recovery                       H2S: < 10 mg/L
  NH3: 98.5% Recovery                       NH3: < 30 mg/L
  Benzene: Condensed & Separated            Phenols: 3350 mg/L (Unstripped)
        │                                         │
        ▼                                         ▼
  [ To SRU / Thermal Oxidizer ]        ┌──────────────────────────────────┐
                                       │ HIGH-PRESSURE FORCED CIRCULATION │ ◄── Motive Steam
                                       │ EVAPORATOR (4.0 bar(g))          │
                                       └────────────────┬─────────────────┘
                                                        │
                                    ┌───────────────────┴───────────────────┐
                                    │                                       │
                                    ▼ CONDENSED DISTILLATE                  ▼ CONCENTRATED HEAVY RESIDUE
                             Purified Water: 43.5 m3/h              Flow Rate: 6.5 m3/h
                             Phenol: < 50 mg/L                      Phenols: 24,500 mg/L
                             TDS: < 100 mg/L                        TDS: 138,000 mg/L
                             (Recycled to Crude Desalter)           (To High-Temp Incinerator)
```

#### Verified Process Analytical Performance:

| Parameter | Feed Concentration | SWS Bottoms Outlet | Evaporator Distillate | Evaporator Concentrate | Overall Removal Efficiency |
| --- | --- | --- | --- | --- | --- |
| **Flow Rate (m3/h)** | 50.0 | 48.2 | 43.5 | 4.7 | 87.0% Volume Reduction |
| **H2S (mg/L)** | 8,500 | 8.5 | <0.5 | <1.0 | >99.99% |
| **NH3 (mg/L)** | 6,200 | 24.0 | <2.0 | 150.0 | 99.6% |
| **BTEX (mg/L)** | 850 | 3.2 | <0.1 | <0.5 | >99.9% |
| **Phenols (mg/L)** | 3,400 | 3,350 | 42.0 | 31,200 | 98.8% (Retained in Concentrate) |
| **TDS (mg/L)** | 18,500 | 19,100 | <80.0 | 174,000 | 99.6% Salt Recovery |

* * *

## 8\. Conclusion & Engineering Best Practices

Designing robust high-pressure strippers and evaporators for petrochemical effluents requires integrating rigorous thermodynamic modeling, mechanical integrity codes, chemical anti-fouling protocols, and corrosion science.

### Key Engineering Recommendations:

1. **Thermodynamic Control:** Always evaluate H2S/NH3 ion-dissociation curves across the full operating temperature window. For simultaneous removal in a single column, maintain bottom liquid temperatures ≥150°C under elevated pressure (>4.5 bar(g)) to overcome ion holding effects.
2. **Prevent Bulk Boiling in Evaporators:** Utilize Forced Circulation evaporator configurations with high fluid velocities (2.5−3.5 m/s) inside tubes and an elevated backpressure loop to ensure flashing occurs strictly inside the vapor separator vessel, preventing rapid coking and tube scaling.
3. **Metallurgy Optimization:** Avoid 300-series austenitic stainless steels in warm, chloridic, or sour environments due to chloride stress corrosion cracking risks. Specify **Duplex 2205** as the baseline material for vessel shells and **Hastelloy C-276** or **Titanium Grade 2** for high-temperature heat exchanger tube bundles.
4. **Mandatory Fouling Mitigation:** Implement dual-stage chemical dosing (free-radical inhibitors in feed; dispersants in reboiler loops) and enforce a minimum tray spacing of 600 mm with fixed valve tray profiles to maximize continuous run-length between turnarounds.
5. **Regulatory & Safety Compliance:** Ensure all pressure containment components conform to **ASME Section VIII Div 1/2**, **TEMA R**, and **NACE MR0175/ISO 15156**, with mandatory post-weld heat treatment (PWHT) to prevent hydrogen-induced cracking in sour petrochemical service.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Sour Water StrippingHigh Pressure EvaporatorsPhenol RemovalPetrochemical WastewaterMetallurgy Selection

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

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator)

## Related Engineering Articles

- [ZLD Evaporators & Crystallizers for High Chloride Tannery Wastewater](https://semcogroups.com/blog/zld-for-leather-tannery-effluent-treatment)
- [Esterification Plant Design: Reaction, Water Removal and Equipment](https://semcogroups.com/blog/esterification-plant-design-water-removal-equipment)
- [Spent Sulphuric Acid Recovery: Lessons from the 2026 Shortage](https://semcogroups.com/blog/spent-sulphuric-acid-recovery-reuse-options)
- [Heavy Metal Recovery & ZLD Systems for Surface Finishing & Electroplating Plants](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants)
- [Condensate Polishing and Boiler Feedwater Engineering for Sugar Mill Cogeneration Plants](https://semcogroups.com/blog/sugar-mill-cogeneration-boiler-feedwater-treatment)
- [Treating High COD/BOD Effluents Before Evaporation: A Comprehensive Engineering Guide](https://semcogroups.com/blog/treating-high-cod-bod-effluents-before-evaporation)
- [Evaporative Treatment of High-Silica Industrial Wastewater](https://semcogroups.com/blog/evaporative-treatment-high-silica-wastewater)

[Original page](https://semcogroups.com/blog/effluent-evaporation-for-petrochemical-refineries)
