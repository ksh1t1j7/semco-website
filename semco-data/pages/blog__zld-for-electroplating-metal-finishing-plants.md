[Back to all articles](https://semcogroups.com/blog)

Zero Liquid Discharge

# Heavy Metal Recovery & ZLD Systems for Surface Finishing & Electroplating Plants

Updated 13 November 202615 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Metal finishing and electroplating plants reach zero liquid discharge by recovering rinse water, returning plating chemicals and metals to the baths, and evaporating the remaining concentrated effluent. Vacuum evaporators work at low temperatures, which suits acidic, metal-laden liquids, and the recovered distillate goes back to the rinses. Corrosion-resistant materials are essential because plating effluents carry acids, chlorides and fluorides.

In this article

01. [Process Overview & Plating Effluent Characterization](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#process-overview-plating-effluent-characterization)
02. [Mass Balance Logic & Drag-Out Sizing Equations](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#mass-balance-logic-drag-out-sizing-equations)
03. [Metal-Specific Bath & Rinse Recovery Technologies](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#metal-specific-bath-rinse-recovery-technologies)
04. [Vacuum Evaporator Technologies for Plating Effluents](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#vacuum-evaporator-technologies-for-plating-effluents)
05. [Acid-Resistant & Corrosion-Resistant Metallurgy Matrix](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#acid-resistant-corrosion-resistant-metallurgy-matrix)
06. [Comprehensive Technology Selection Matrix](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#comprehensive-technology-selection-matrix)
07. [Real-World Engineering Case Study: Automotive Electroplating Plant](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#real-world-engineering-case-study-automotive-electroplating-)
08. [Mechanical Design & Code Compliance Standards](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#mechanical-design-code-compliance-standards)
09. [Engineering Best Practices & Operational Recommendations](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#engineering-best-practices-operational-recommendations)
10. [Conclusion](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#conclusion)
11. [Frequently asked questions](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants#faq)

Surface finishing and electroplating facilities generate some of the most toxic, highly regulated, and valuable industrial wastewater streams. Containing elevated concentrations of heavy metals such as Nickel (_N_ _i_ 2+), Hexavalent Chromium (_C_ _r_ 6+), Copper (_C_ _u_ 2+), Zinc (_Z_ _n_ 2+), Cadmium (_C_ _d_ 2+), alongside complexing agents, fluorides, nitrates, and toxic cyanides (_C_ _N_ −), plating effluent poses severe environmental risks if discharged without comprehensive treatment.

Driven by stringent environmental regulations, water scarcity, and the economic incentive to recover high-purity metal salts and process chemicals, the global surface finishing sector is rapidly adopting **[Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) (ZLD)** and closed-loop resource recovery systems.

This technical guide provides chemical process and mechanical design engineers with an authoritative reference for designing, sizing, and implementing heavy metal recovery and ZLD systems. Key topics include drag-out reduction, rinse water segregation, bath recovery, low-temperature vacuum evaporators, acid-resistant metallurgy (Hastelloy C-276, Titanium Grade 2/7, fluoropolymers), and mechanical design considerations under ASME and TEMA standards.

* * *

## 1\. Process Overview & Plating Effluent Characterization

Industrial electroplating lines involve sequential steps: alkaline degreasing, acid pickling, electro-deposition/conversion coating, and post-treatment passivations, interspersed with counter-current water rinsing stages. Wastewater generation primary occurs via **drag-out**—the thin film of plating solution adhering to parts and racks as they transition from bath to rinse tanks.

```
                  RAW PARTS INPUT
                         │
                         ▼
        ┌──────────────────────────────────┐
        │  Pre-Treatment & Acid Pickling   │ ──► Spent Acid (Pickling Effluent)
        └──────────────────────────────────┘
                         │
                         ▼
        ┌──────────────────────────────────┐
        │      Plating / Coating Bath      │ ◄── Reclaimed Bath Concentrate
        │   (Nickel / Chrome / Cyanide)    │
        └──────────────────────────────────┘
                         │ (Drag-out Film)
                         ▼
        ┌──────────────────────────────────┐
        │   Counter-Current Rinse Cascade  │ ──► Dilute Rinse Wastewater
        └──────────────────────────────────┘
                         │
                         ▼
                  FINISHED PARTS
```

### 1.1 Key Stream Classifications & Chemical Characteristics

Plating wastewater cannot be treated as a monolithic effluent due to incompatible chemistries (e.g., mixing cyanide with acid liberates lethal _H_ _C_ _N_ gas, while mixing hexavalent chromium with organics hinders reduction). Proper **stream segregation at source** is mandatory for safety and resource recovery:

1. **Nickel Plating Streams (Watts Nickel, Bright Nickel, Electroless Nickel):**

   - _Composition:_ _N_ _i_ _S_ _O_ 4, _N_ _i_ _C_ _l_ 2, _H_ 3 _B_ _O_ 3 (boric acid buffer), hypophosphites, organic brighteners.
   - _Characteristics:_ High TDS, pH 3.8–4.5, _N_ _i_ 2+ concentration in drag-out rinse: 200–2,500 mg/L. Electroless nickel contains strong chelating agents (citrates, glycolates).

2. **Chromium Plating & Conversion Streams (Hexavalent & Trivalent):**

   - _Composition:_ _C_ _r_ _O_ 3 (chromic acid), _H_ 2 _S_ _O_ 4, trivalent chromium salts (_C_ _r_ 3+3), catalysts (fluorides, silicates).
   - _Characteristics:_ Strongly oxidizing, highly acidic (pH 1.0–2.0), _C_ _r_ 6+ concentration: 100–5,000 mg/L. Extremely corrosive to conventional stainless steels.

3. **Cyanide-Based Plating Streams (Copper, Zinc, Silver, Gold Cyanide Baths):**

   - _Composition:_ _N_ _a_ _C_ _N_, _K_ _C_ _N_, metal-cyanide complexes like \[ _C_ _u_( _C_ _N_)4\]3−, \[ _Z_ _n_( _C_ _N_)4\]2−, \[ _A_ _u_( _C_ _N_)2\]−.
   - _Characteristics:_ Strongly alkaline (pH 10.5–12.5), highly toxic. Free CN and complexed CN concentration: 50–1,500 mg/L.

4. **Acid Pickling & Stripping Solutions:**

   - _Composition:_ Hydrochloric acid (_H_ _C_ _l_), Sulfuric acid (_H_ 2 _S_ _O_ 4), Nitric acid (_H_ _N_ _O_ 3), Hydrofluoric acid (_H_ _F_).
   - _Characteristics:_ Extremely low pH (< 0.5), high iron/base metal dissolution (_F_ _e_ 2+/3+, _A_ _l_ 3+), heavy scale-forming tendency during evaporation.

* * *

## 2\. Mass Balance Logic & Drag-Out Sizing Equations

Maximizing heavy metal recovery begins at the plating tank through mechanical drag-out minimization and multi-stage counter-current rinse cascade design.

```
 Bath (C₀)       Rinse N (Cₙ)     ...     Rinse 2 (C₂)        Rinse 1 (C₁)
┌─────────┐      ┌───────────┐           ┌───────────┐       ┌───────────┐
│ Plating │─Drag-►│  Rinse N  │── Drag ──►│  Rinse 2  │─Drag-►│  Rinse 1  │
│  Tank   │ out  │   Tank    │   out     │   Tank    │ out   │   Tank    │
└─────────┘      └───────────┘           └───────────┘       └───────────┘
                       ▲                       ▲                   ▲
                       │                       │                   │
                  Fresh Water ◄────── Flow ────┴───── Flow ────────┘
                    Input (V_R)
```

### 2.1 Drag-Out Mass Balance Equation

For a steady-state _N_-stage counter-current rinse system, the concentration of metal in the final (most dilute) rinse tank (_C_ _N_) relative to the bath concentration (_C_ 0) is derived by mass balance:

_C_ _N_=_C_ 0·\[_V_ _D__V_ _R_+_V_ _D_\]_N_

Where:

- _C_ 0 = Heavy metal concentration in the plating bath (g/L or mg/L)
- _C_ _N_ = Heavy metal concentration in the final rinse stage (g/L or mg/L)
- _V_ _D_ = Volumetric drag-out rate adhering to workpieces (L/h)
- _V_ _R_ = Fresh rinse water flow rate (L/h)
- _N_ = Number of counter-current rinse stages (typically _N_ =3 or 4)

Rearranging to determine required rinse water flow rate (_V_ _R_) for a target rinse purity ratio (_R_ =_C_ 0/_C_ _N_):

_V_ _R_=_V_ _D_·(_R_ 1/ _N_−1)

> **Key Design Takeaway:** Increasing from a single rinse stage (_N_ =1) to a 3-stage cascade (_N_ =3) reduces fresh water requirements (and subsequent ZLD evaporator thermal load) by **up to 95%** while maintaining identical workpiece cleanliness.

### 2.2 Thermodynamic Sizing of Vacuum Evaporators

The thermal energy required to vaporize water from plating rinse effluent under vacuum is calculated via energy balance:

_Q_ _e_ _v_ _a_ _p_=_m__e_ _v_ _a_ _p_·\[_C_ _p_·(_T_ _b_ _o_ _i_ _l_−_T_ _f_ _e_ _e_ _d_)+Δ_H_ _v_ _a_ _p_(_P_ _v_ _a_ _c_)\]+_Q_ _l_ _o_ _s_ _s_

Where:

- _m__e_ _v_ _a_ _p_ = Distillate production rate (kg/h)
- _C_ _p_ = Specific heat capacity of the feed solution (kJ/kg·°C)
- _T_ _b_ _o_ _i_ _l_ = Boiling temperature at operating vacuum pressure _P_ _v_ _a_ _c_ (°C)
- _T_ _f_ _e_ _e_ _d_ = Feed supply temperature (°C)
- Δ_H_ _v_ _a_ _p_ = Latent heat of vaporization at _P_ _v_ _a_ _c_ (kJ/kg)
- _Q_ _l_ _o_ _s_ _s_ = Thermal radiation losses (∼3−5% of total heat input)

#### Boiling Point Elevation (BPE) Correction

Plating concentrates exhibit significant Boiling Point Elevation due to high dissolved salt and acid concentrations:

Δ_T_ _B_ _P_ _E_=_K_ _b_· _m_· _i_·γ±

Where _K_ _b_ is the ebullioscopic constant of water (0.512°C·kg/mol), _m_ is molality, _i_ is the van 't Hoff factor, and γ± is the mean ionic activity coefficient. In concentrated chromic acid or nickel sulfate baths, Δ_T_ _B_ _P_ _E_ can reach 6°C−14°C, requiring higher temperature lifts in heat pumps or MVR compressors.

* * *

## 3\. Metal-Specific Bath & Rinse Recovery Technologies

```
                  SEATED PLATING WASTEWATERS
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
┌──────────────┐       ┌──────────────┐       ┌────────────────┐
│ Nickel Rinse │       │ Chrome Rinse │       │ Cyanide Rinse  │
└──────────────┘       └──────────────┘       └────────────────┘
       │                       │                       │
       ▼                       ▼                       ▼
┌──────────────┐       ┌──────────────┐       ┌────────────────┐
│Chelating IX  │       │ Acid Cation  │       │ Alkaline AOP / │
│Concentration │       │ Exchange (IX)│       │ Chlorination   │
└──────────────┘       └──────────────┘       └────────────────┘
       │                       │                       │
       ▼                       ▼                       ▼
┌──────────────┐       ┌──────────────┐       ┌────────────────┐
│ Vacuum Evap. │       │ Vacuum Evap. │       │ Vacuum Evap.   │
│ (Titanium/SS)│       │  (Ti-0.15Pd) │       │ (Hastelloy C)  │
└──────────────┘       └──────────────┘       └────────────────┘
       │                       │                       │
       ▼                       ▼                       ▼
┌──────────────┐       ┌──────────────┐       ┌────────────────┐
│ Nickel Salt  │       │ Chromic Acid │       │ Neutralized    │
│ Return Bath  │       │ Return Bath  │       │ Crystallizer   │
└──────────────┘       └──────────────┘       └────────────────┘
```

### 3.1 Nickel Bath & Rinse Recovery Loop

Nickel recovery is economically attractive due to the market value of _N_ _i_ _S_ _O_ 4 and _N_ _i_ _C_ _l_ 2.

1. **Selective Ion Exchange (IX) Pre-Concentration:**

   - Rinse water is passed through a **chelating resin** featuring iminodiacetic acid or aminophosphonic functional groups.
   - Resin selectively binds _N_ _i_ 2+ ions while passing sodium and organic additives.
   - Regeneration with 10% _H_ 2 _S_ _O_ 4 produces a concentrated _N_ _i_ _S_ _O_ 4 eluate (30−50 g/L _N_ _i_ 2+).

2. **Vacuum Evaporative Concentration:**

   - Eluate is fed to a low-temperature vacuum evaporator operating at 40−45°C (40−60 mbar(a)).
   - Concentration reaches 150−200 g/L _N_ _i_ 2+, matching Watts nickel bath specifications.
   - Distillate (< 2 mg/L TDS, < 0.5 mg/L Ni) is recycled directly to the first rinse stage.

### 3.2 Hexavalent Chromium (_C_ _r_ 6+) Recovery Loop

Chromic acid (_C_ _r_ _O_ 3) is a powerful oxidizer that degrades conventional organic IX resins and corrodes standard metals.

1. **Cation Exchange Contaminant Removal:**

   - Drag-out rinse is passed through a strong acid cation (SAC) resin in _H_ + form.
   - Trivalent chromium (_C_ _r_ 3+), Iron (_F_ _e_ 3+), Copper (_C_ _u_ 2+), and Aluminum (_A_ _l_ 3+) cations are selectively removed, purifying the hexavalent chromate species (_H_ 2 _C_ _r_ _O_ 4/ _H_ _C_ _r_ _O_ −4).

2. **Evaporative Bath Concentration:**

   - The purified solution undergoes low-temperature vacuum evaporation using **Titanium Grade 7 (Ti-0.15Pd)** heat exchangers and vapor bodies.
   - Reaches 250−400 g/L _C_ _r_ _O_ 3, allowing direct return to the plating tank.

### 3.3 Cyanide Destruction & Recovery Loop

Cyanide streams present severe chemical hazards and cannot enter evaporators in toxic forms.

1. **Two-Stage Alkaline Chlorination (Conventional Destruction):**

   - _Stage 1 (Cyanate Conversion):_ _p_ _H_ ≥10.5, Addition of _N_ _a_ _O_ _C_ _l_:
     _C_ _N_ −+ _O_ _C_ _l_ −⟶ _C_ _N_ _O_ −+ _C_ _l_ −(τ=15−30 min)
   - _Stage 2 (Complete Destruction):_ Adjust to _p_ _H_ =8.0−8.5, Additional _N_ _a_ _O_ _C_ _l_:
     2 _C_ _N_ _O_ −+3 _O_ _C_ _l_ −+_H_ 2 _O_ ⟶2 _C_ _O_ 2↑+_N_ 2↑+3 _C_ _l_ −+2 _O_ _H_ −(τ=45−60 min)

2. **Advanced Oxidation Processes (AOP) for Heavy Metal Complexes:**

   - Refractory cyanide complexes (e.g., nickel-cyanide \[ _N_ _i_( _C_ _N_)4\]2−, iron-cyanide \[ _F_ _e_( _C_ _N_)6\]4−) resist chlorination.
   - UV/_H_ 2_O_ 2 or Ozone (_O_ 3/_H_ 2_O_ 2) AOP oxidizes complexed ligands, precipitating metals as hydroxides while converting CN to inert _C_ _O_ 2 and _N_ 2.

3. **ZLD Integration:**

   - De-cyanidized, heavy-metal-precipitated effluent is passed to a high-efficiency vacuum evaporator for final salt crystallization.

* * *

## 4\. Vacuum Evaporator Technologies for Plating Effluents

Selecting the correct thermal evaporation technology is critical for energy efficiency, capital expenditure, and corrosion control.

```
       LOW-TEMPERATURE HEAT PUMP VACUUM EVAPORATOR (SCHEMATIC)

                        ┌───────────────────────┐
                        │   Vapor Separator     │
                        │      (30-50 mbar)     │
                        └──────────┬────────────┘
                                   │ Vapor (40°C)
                                   ▼
 ┌──────────────┐       ┌───────────────────────┐       ┌──────────────┐
 │ Refrigerant  │──────►│ Shell & Tube / Plate  │──────►│ Expansion    │
 │ Compressor   │ Hot   │ Condenser / Boiler    │ Cold  │ Valve        │
 └──────────────┘ Gas   └──────────┬────────────┘ Liquid└──────────────┘
   (R134a/R410A)                   │ Distillate
                                   ▼
                        ┌───────────────────────┐
                        │ Clean Distillate Water│
                        │    (<5 ppm TDS)       │
                        └───────────────────────┘
```

### 4.1 Heat Pump Vacuum Evaporators (HPVE)

HPVE systems utilize a closed refrigeration loop (R134a, R410A, or R1234yf) as both heat source and heat sink.

- **Operating Principle:** The refrigerant condenser supplies latent heat to boil the plating effluent under high vacuum (30−50 mbar(a) at 35−45°C). The evolved water vapor is drawn to the refrigerant evaporator, where it condenses into pure distillate while vaporizing the refrigerant.
- **Specific Power Consumption:** 120−180 kWh/m3 of evaporated water.
- **Best Use Case:** Low-to-medium flow rates (0.5−15 m3/day), highly corrosive, or heat-sensitive streams (chromic acid, bright nickel).

### 4.2 Mechanical Vapor Recompression (MVR) Evaporators

MVR technology uses a high-efficiency centrifugal fan or roots blower to compress evolved process vapor, raising its pressure and saturation temperature to act as the heating medium in the same vessel.

- **Operating Principle:** Process vapor from the boiling chamber is compressed across a pressure ratio of 1.5−2.2, increasing enthalpy. The superheated vapor is fed into the heating shell, condensing and giving up latent heat to the boiling liquid.
- **Specific Power Consumption:** 35−65 kWh/m3 of evaporated water.
- **Best Use Case:** Large-scale centralized plating plants (>25 m3/day) with high volume rinse wastewater.

### 4.3 Agitated Thin Film Dryers (ATFD) & Crystallizers

To achieve absolute ZLD, concentrated liquid slurry from HPVE or [MVR evaporators](https://semcogroups.com/process/equipment/mvr-evaporator) (45−55% Total Solids) is routed to an ATFD or Forced Circulation Crystallizer.

- **ATFD Design:** A vertical vessel fitted with an internal rotating blade assembly (clearance 1.0−2.0 mm from shell wall). The high-shear agitation spreads slurry into a turbulent thin film, maximizing heat transfer coefficients (_U_ =1,400−2,200 W/m2·K).
- **Output:** Solid dry powder/cake (90−95% Dry Solids) discharged via automated double-dump valves into heavy metal disposal drums or pyrometallurgical recovery skips.

* * *

Working on this in your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Heavy%20Metal%20Recovery%20%26%20ZLD%20Systems%20for%20Surface%20Finishing%20%26%20E) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Heavy%20Metal%20Recovery%20%26%20ZLD%20Systems%20for%20Surface%20Finishing%20%26%20Electroplating%20Plants.)

## 5\. Acid-Resistant & Corrosion-Resistant Metallurgy Matrix

Plating effluents contain aggressive combinations of free mineral acids, halide ions (_C_ _l_ −,_F_ −), and oxidizing agents (_C_ _r_ 6+, _N_ _O_ −3). Selecting incorrect metallurgy leads to rapid catastrophic pitting, stress corrosion cracking (SCC), or intergranular oxidation.

| Metallurgy Class | Recommended Alloy Grade | Suitable Application / Stream | Unsuitable Environments / Limitations | Key Corrosion Mechanism Controlled |
| --- | --- | --- | --- | --- |
| **Austenitic Stainless Steel** | SS316L / 1.4404 | Neutral rinse waters, alkaline cleaners, _p_ _H_ >6.0, _C_ _l_ −<500 mg/L | Acid pickling, chromic acid, _C_ _l_ −>1,000 mg/L | Uniform corrosion in non-aggressive rinse |
| **Duplex Stainless Steel** | Duplex 2205 (UNS S31803) | High-chloride neutral wastewater, _C_ _l_ −≤10,000 mg/L, mild organic acids | Strong oxidizing acids, _H_ _F_, low pH (<2.0) | Pitting Corrosion & Chloride-induced SCC (_P_ _R_ _E_ _N_ ≥34) |
| **Super Duplex** | Super Duplex 2507 (UNS S32750) | Concentrated salt streams, _C_ _l_ −≤35,000 mg/L, _p_ _H_ >3.0 | Nitric-Hydrofluoric acid mixtures | High PREN (≥42) pitting & crevice protection |
| **Nickel-Chromium-Moly Alloys** | **Hastelloy C-276** (UNS N10276) | Mixed sulfuric-hydrochloric acids, high chloride acidic evaporators, cyanide chlorination | Highly oxidizing nitric acid at high temperatures | Severe pitting, crevice attack, and reducing acid attack |
| **Commercially Pure Titanium** | **Titanium Grade 2** (UNS R50400) | Chromic acid (_C_ _r_ _O_ 3) recovery, nitric acid passivations, wet chlorine | **Hydrofluoric acid (_H_ _F_)**, dry chlorine gas, reducing acids | High oxidation resistance via _T_ _i_ _O_ 2 passive film |
| **Palladium-Stabilized Titanium** | **Titanium Grade 7** (UNS R52400) | Highly acidic chromic/sulfuric mixtures with trace halides | Hydrofluoric acid (_H_ _F_) under all conditions | Enhanced crevice corrosion resistance in hot acid |
| **Fluoropolymer Linings** | PTFE / PFA / PVDF / ECTFE | Acid pickling evaporator shells, _H_ _F_ + _H_ _N_ _O_ 3 bath concentrations | Mechanical abrasion from crystalline slurries | Total chemical immunity across _p_ _H_ 0−14 |
| **Specialized Non-Metals** | Impervious Graphite | Hydrochloric acid (_H_ _C_ _l_) [reboilers](https://semcogroups.com/process/equipment/reboiler) & evaporators | Strong oxidizers (concentrated _H_ _N_ _O_ 3, _C_ _r_ _O_ 3) | Thermal conductivity (120−150 W/m·K) with _H_ _C_ _l_ immunity |

* * *

## 6\. Comprehensive Technology Selection Matrix

Comparing core process configurations for electroplating wastewater ZLD:

| Evaluation Parameter | Heat Pump Evaporator (HPVE) | [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) | [Multi-Effect Evaporator](https://semcogroups.com/process/equipment/multi-effect-evaporator) ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) | Combined IX + RO + HPVE |
| --- | --- | --- | --- | --- |
| **Optimal Capacity Range** | 0.5−15 m3/day | 20−200+ m3/day | 30−150 m3/day | 10−100 m3/day |
| **Specific Electrical Energy** | 120−180 kWh/m3 | 35−65 kWh/m3 | 15−25 kWh/m3 (\+ Steam: 0.2−0.35 t/m3) | 40−80 kWh/m3 (Combined) |
| **Operating Temperature** | 35−45°C (Low Temp Vacuum) | 85−105°C | 60−110°C | 35−45°C (Evaporator stage) |
| **Thermal Source Requirement** | None (Electricity only) | None (Electricity only) | External Steam / Thermal Oil | Electricity (+ Membrane Power) |
| **Footprint Requirement** | Very Compact (5−15 m2) | Medium (30−80 m2) | Large (80−200 m2) | Medium (25−60 m2) |
| **Handling Corrosive Feed** | Excellent (Alloy/Titanium options) | Moderate (Compressor metallurgy critical) | Moderate (Multi-vessel alloy costs high) | High (Pre-concentration limits thermal volume) |
| **Distillate Quality** | <5 mg/L TDS (<0.1 ppm Metals) | <10 mg/L TDS | <15 mg/L TDS | <5 mg/L TDS |
| **CAPEX Scale** | Low-Medium | High | Medium-High | Medium |
| **OPEX Scale** | Low (Small volume) / Med | Very Low (Large volume) | High (If steam cost high) | Lowest (Optimized mass balance) |

* * *

## 7\. Real-World Engineering Case Study: Automotive Electroplating Plant

### 7.1 Plant Overview & Challenge

An automotive OEM component supplier operated decorative Bright Chrome, Watts Nickel, and Acid Copper plating lines, generating **80 m3/day** of mixed rinse effluent and spent drag-out solutions. Regional environmental guidelines mandated complete **Zero Liquid Discharge (ZLD)** with strict zero heavy metal discharge off-site.

- **Feed Water Characteristics:**

  - Flow rate: 80 m3/day (3.33 m3/h continuous operation)
  - Total Dissolved Solids (TDS): 4,200 mg/L
  - Heavy Metal Profile: _N_ _i_ 2+=180 mg/L, _C_ _r_ 6+=95 mg/L, _C_ _u_ 2+=140 mg/L, _Z_ _n_ 2+=45 mg/L
  - pH: 2.8−3.4

```
                   MIXED PLATING RINSE EFFLUENT (80 m³/day)
                                      │
                                      ▼
                        ┌───────────────────────────┐
                        │ Source Stream Segregation │
                        └─────────────┬─────────────┘
                                      │
          ┌───────────────────────────┼───────────────────────────┐
          ▼                           ▼                           ▼
┌───────────────────┐       ┌───────────────────┐       ┌───────────────────┐
│ Acid Copper Line  │       │ Watts Nickel Line │       │ Chrome Rinse Line │
└─────────┬─────────┘       └─────────┬─────────┘       └─────────┬─────────┘
          │                           │                           │
          ▼                           ▼                           ▼
┌───────────────────┐       ┌───────────────────┐       ┌───────────────────┐
│ Electrodialysis / │       │ Selective IX      │       │ SAC Ion Exchange  │
│ RO Pre-Conc.      │       │ Chelating Resin   │       │ Contaminant Purif.│
└─────────┬─────────┘       └─────────┬─────────┘       └─────────┬─────────┘
          │                           │                           │
          │ Concentration             │ Concentrate Eluate        │ Purified Chromate
          ▼                           ▼                           ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 Vacuum Evaporator Array (HPVE)                          │
│          - Chrome Unit: Titanium Grade 7 Heat Exchanger                 │
│          - Nickel/Copper Unit: Hastelloy C-276 Shell & Tube              │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
    ┌───────────────────────────┐           ┌───────────────────────────┐
    │ High-Purity Distillate    │           │ Concentrated Metal Slurry │
    │ (< 3 ppm TDS)             │           └─────────────┬─────────────┘
    │ Reused in Rinse Tanks     │                         │
    └───────────────────────────┘                         ▼
                                            ┌───────────────────────────┐
                                            │ Agitated Thin Film Dryer  │
                                            │ (ATFD - Hastelloy C-276)  │
                                            └─────────────┬─────────────┘
                                                          │
                                                          ▼
                                            ┌───────────────────────────┐
                                            │ Dry Metal Salt Cake       │
                                            │ Hazardous Waste Disposal/ │
                                            │ Metal Smelter Recovery    │
                                            └───────────────────────────┘
```

### 7.2 Implemented Process Scheme & Equipment Sizing

1. **Source Stream Segregation & Recovery:**

   - _Nickel Line:_ Installed 2-stage chelating IX system. Recovered 98.5% of _N_ _i_ 2+ as a 45 g/L _N_ _i_ _S_ _O_ 4 solution, routed to a dedicated low-temperature Heat Pump Evaporator. Bath concentrate was returned directly to Watts Nickel plating tanks, saving **14,200 kg/year of _N_ _i_ _S_ _O_ 4 chemical purchases**.
   - _Chrome Line:_ Purified hexavalent chromium drag-out via strong acid cation resin (removing _F_ _e_ 3+ and _C_ _u_ 2+) followed by a **Titanium Grade 7 HPVE unit** concentrating _C_ _r_ _O_ 3 to 300 g/L for direct bath replenishment.

2. **Bulk Rinse Water ZLD Train:**

   - Remaining mixed rinse water (65 m3/day) was pH-adjusted to 8.5 with _N_ _a_ _O_ _H_, passivated, and filtered through high-pressure Reverse Osmosis (RO) membranes to achieve a 75% permeate recovery (48.75 m3/day).
   - RO Concentrate (16.25 m3/day, TDS ∼16,800 mg/L) was fed to a **Hastelloy C-276 Forced Circulation Vacuum Evaporator**.
   - Evaporator concentrate (50% TS) was fed to a vertical **Hastelloy C-276 Agitated Thin Film Dryer (ATFD)**.

### 7.3 Performance Data & Mass Balance Summary

- **Total Distillate / Permeate Reclaimed:** 79.2 m3/day (99.0% overall liquid recovery).
- **Distillate Purity:** TDS <3.0 mg/L, Heavy Metals (_N_ _i_, _C_ _r_, _C_ _u_) <0.05 mg/L, conductivity <5μS/cm. Direct reuse in Rinse Stage 1 & 2.
- **ATFD Solid Cake Output:** 310 kg/day dry mixed metal sulfate/chloride powder (94% DS).
- **Energy Footprint:**

  - RO System: 1.8 kWh/m3
  - Vacuum Evaporator: 135 kWh/m3 (feed basis)
  - Total ZLD Plant Power Consumption: 32.4 kWh/m3 of raw effluent treated.

* * *

## 8\. Mechanical Design & Code Compliance Standards

Designing process vessels, heat exchangers, and piping for electroplating ZLD plants requires strict adherence to international mechanical codes to withstand vacuum pressure and severe chemical degradation.

```
       ASME SECTION VIII DIV 1 / TEMA CLASS C EVAPORATOR VESSEL

                         Vapor Outlet to Condenser
                                  ▲
                                  │
                          ┌───────┴───────┐
                          │ Demister Pad  │ (Hastelloy C-276 / Titanium Mesh)
                         ┌┴───────────────┴┐
                         │                 │
     Effluent Feed ────► │  Vapor Body /   │ ◄── ASME Flange (Class 150 ANSI)
                         │ Disengagement   │
                         │     Space       │ Shell: Hastelloy C-276 or
                         │                 │ Titanium Gr. 2 (ASME Sec VIII)
                         └┴───────────────┴┘
                          │ Callandria     │
                          │ Heating Bundle │ TEMA Class C Floating Head
                         ┌┴───────────────┴┐ (Titanium / Hastelloy Tubes)
     Steam / Hot Fluid ─►│ ┌─────────────┐ │
                         │ │  Tubesheet  │ │ ── Explosion Bonded Clad Sheet
                         │ └─────────────┘ │
                         └─────────────────┘
                                  │
                                  ▼
                         Concentrated Slurry Out
```

### 8.1 ASME [Pressure Vessel](https://semcogroups.com/process/equipment/pressure-vessel) Code (ASME Section VIII Div 1)

1. **Vacuum Design Parameters:**

   - Evaporator vapor bodies must be rated for **Full Vacuum (FV / 1.013 bar external pressure)** and internal operating pressures up to **3.5 bar(g)** (for [CIP](https://semcogroups.com/process/equipment/cip-system) sanitization cycles).
   - Stiffening ring calculations per **ASME Section VIII Div 1, UG-28** to prevent shell buckling under external pressure:
     _P_ _a_=4 _B_3(_D_ _o_/ _t_)
     Where _B_ is the factor determined from ASME Material Group curves, _D_ _o_ is outside shell diameter, and _t_ is minimum shell wall thickness.

2. **Corrosion Allowance (_C_ _A_):**

   - For solid alloy construction (Hastelloy C-276, Titanium Gr 2), _C_ _A_ =0.5−1.0 mm.
   - For carbon steel vessels lined with PVDF or ECTFE, _C_ _A_ =3.0 mm on base metal, with spark testing per **NACE SP0188** (10–15 kV high-voltage dielectric testing).

### 8.2 TEMA Heat Exchanger Design (TEMA Class C & R)

1. **Tubular Exchangers for Corrosive Evaporators:**

   - **TEMA Type BEM / BEU** [shell and tube](https://semcogroups.com/process/equipment/shell-tube-heat-exchanger) configurations are standard.
   - Tubesheets: Explosively clad **Titanium Gr 2 on SS316L** or **Hastelloy C-276 clad on CS** per **ASTM A265 / B898**.
   - Tube-to-Tubesheet Joints: Strength welded and expanded per **ASME VIII Div 1 App. HH**.

2. **Vibration Mitigation:**

   - Baffle spacing calculated per TEMA standards to avoid acoustic resonance and fluid-elastic instability caused by two-phase boiling vapor flow. Maximum unsupported tube span strictly enforced.

### 8.3 Tankage & Piping Standards

- **Chemical [Storage Tanks](https://semcogroups.com/process/equipment/storage-tank):** Designed per **API 650 (App. J for shop-fabricated tanks)** or **ASTM D3299** for filament-wound glass-fiber-reinforced thermosetting resin (FRP) tanks lined with dual-laminate thermoplastics (PVC/FRP or PVDF/FRP).
- **Overpressure & Vacuum Relief:** Emergency venting sized per **API 2000**. Dual-acting vacuum relief valves with PTFE diaphragms mounted on evaporator head space to prevent vessel collapse during sudden steam collapse or power interruption.
- **Piping Specifications:** **ASME B31.3 Process Piping Code**. Lined piping (PTFE-lined seamless CS pipe per ASTM F1545) or solid Titanium (ASTM B337/B363) with Class 150 raised-face (RF) flanged joints.

* * *

## 9\. Engineering Best Practices & Operational Recommendations

1. **Mandatory Source Segregation:**

   - _Never_ mix cyanide rinse streams with acidic drag-outs prior to complete two-stage cyanide destruction.
   - Isolate complexing agent streams (electroless nickel, EDTA cleaners) from standard heavy metal precipitating tanks.

2. **Prevent Scaling in Thermal Evaporators:**

   - Maintain continuous anti-scalant dosing (phosphonates or polyacrylates) if hardness (_C_ _a_ 2+, _M_ _g_ 2+) or sulfates (_S_ _O_ 2−4) exceed solubility thresholds.
   - Implement automated **Clean-In-Place (CIP)** loops using 5–10% citric acid or dilute _H_ _N_ _O_ 3 flushed at 60°C for 2 hours every 150–300 operating hours.

3. **Materials Selection Safeguards:**

   - Avoid standard SS304/SS316L in any evaporator processing plating rinse with _C_ _l_ −>1,000 mg/L or _p_ _H_ <4.0.
   - Never use Titanium in environments containing free **Hydrofluoric Acid (_H_ _F_)** or fluoroborates unless complexed with excessive aluminum ions. Use Hastelloy C-276 or graphite instead.

4. **Foam Mitigation:**

   - Organic surfactant drag-out from alkaline degreasers causes severe foaming in vacuum evaporators, leading to liquid carryover and distillate contamination.
   - Install mechanical foam breakers, anti-foam dosing pumps (food-grade silicone or polyether-based), and oversized vapor disengagement spaces with high-efficiency PTFE demister pads.

5. **Automation & Safety Interlocks:**

   - Equip vacuum evaporators with high-level sensor interlocks, automatic density-based slurry discharge controls, and continuous distillate conductivity monitoring (<10μS/cm). If conductivity spikes, distillate automatically diverts to the raw effluent equalization tank.

* * *

## 10\. Conclusion

Zero Liquid Discharge and heavy metal recovery in the surface finishing and electroplating industry transform a critical environmental liability into a sustainable, closed-loop resource recovery model. By integrating mechanical drag-out reduction, source stream segregation, specialized ion exchange, low-temperature heat pump vacuum evaporators, and ATFD crystallizers, plants can achieve >99% water reuse while recovering high-purity metal salts.

Successful ZLD execution relies on rigorous thermodynamic sizing, precise mass balancing, and strict adherence to corrosion-resistant metallurgical specifications (Hastelloy C-276, Titanium Grade 2/7) and [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) design codes (ASME Section VIII, TEMA Class C).

* * *

_For engineering support, custom vacuum evaporator sizing, or metallurgical selection for electroplating ZLD plants, contact the **SEMCO Engineering Team**._

## Frequently asked questions

Can a plating shop achieve zero liquid discharge?

Yes. Segregating streams, reducing drag-out, recovering rinse water by ion exchange or RO, and evaporating the concentrate under vacuum lets most plating shops reuse almost all their water.

Why use vacuum evaporators for plating effluent?

They boil at low temperature, which reduces corrosion and lets concentrated plating chemicals be returned to the bath, while the distillate is clean enough for rinsing.

Which materials are used for plating effluent evaporators?

Depending on the chemistry: high alloys such as Hastelloy or titanium, duplex stainless steels, or non-metallic and lined construction for strongly acidic or fluoride-bearing streams.

Can metals be recovered from plating effluent?

Yes. Nickel, chromium, copper, zinc and precious metals are commonly recovered by drag-out recovery, ion exchange or electrowinning, which offsets part of the ZLD cost.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Heavy Metal RecoveryElectroplating ZLDVacuum EvaporatorsHastelloy C-276Titanium MetallurgyPlating Wastewater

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
- [FGD Blowdown Treatment & ZLD Engineering in Power Stations](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
- [Customized MEE & ATFD Systems for Fine & Specialty Chemicals](https://semcogroups.com/blog/zld-for-specialty-chemical-manufacturing-plants)
- [High-Purity Evaporation & Concentration Systems for API & Bulk Drug Pharma Processing: cGMP Design, Thermal Kinetics, and CIP Validation](https://semcogroups.com/blog/evaporators-for-api-bulk-drug-pharma-plants)

[Original page](https://semcogroups.com/blog/zld-for-electroplating-metal-finishing-plants)
