[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Lithium, Nickel & Cobalt Salt Recovery Crystallizers for EV Battery Recycling

22 July 202613 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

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

01. [Upstream Black Mass Hydrometallurgy & Solution Conditioning](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#upstream-black-mass-hydrometallurgy-solution-conditioning)
02. [Thermodynamics, Phase Equilibrium & Crystallization Principles](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#thermodynamics-phase-equilibrium-crystallization-principles)
03. [Detailed Mechanical & Process Design Parameters](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#detailed-mechanical-process-design-parameters)
04. [Thermodynamic Sizing Equations & Kinetic Logic](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#thermodynamic-sizing-equations-kinetic-logic)
05. [Crystallizer Technology Selection Matrix](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#crystallizer-technology-selection-matrix)
06. [Zero Liquid Discharge (ZLD) Integration & Mother Liquor Recirculation](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#zero-liquid-discharge-zld-integration-mother-liquor-recircul)
07. [Real-World Engineering Case Study: 15,000 TPA Black Mass Facility](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#real-world-engineering-case-study-15-000-tpa-black-mass-faci)
08. [Engineering Best Practices & Operational Control Strategies](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#engineering-best-practices-operational-control-strategies)
09. [Conclusion](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#conclusion)
10. [Frequently asked questions](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling#faq)

> **Executive Engineering Summary:** The exponential growth of the Electric Vehicle (EV) market has transformed end-of-life lithium-ion battery (LIB) recycling from a secondary environmental compliance task into a primary strategic source of critical battery-grade materials. At the heart of advanced hydrometallurgical recycling facilities lies the fractional crystallization circuit. Transforming complex, multi-component Pregnant Leach Solutions (PLS) into ultra-pure, battery-grade salts (>99.5% to >99.9% purity)—including Lithium Carbonate (_L_ _i_ 2 _C_ _O_ 3), Lithium Hydroxide Monohydrate (_L_ _i_ _O_ _H_·_H_ 2 _O_), Nickel Sulfate Hexahydrate (_N_ _i_ _S_ _O_ 4·6_H_ 2 _O_), and Cobalt Sulfate Heptahydrate (_C_ _o_ _S_ _O_ 4·7_H_ 2 _O_)—requires rigorous thermodynamic modeling, custom crystallizer hydraulics, and closed-loop [Zero Liquid Discharge](https://semcogroups.com/process/technology/zero-liquid-discharge) (ZLD) integration.

* * *

## 1\. Upstream Black Mass Hydrometallurgy & Solution Conditioning

The recovery of battery-grade metals begins with the mechanical pretreatment of spent lithium-ion cells (NMC, LCO, LFP chemistries). Mechanical shredding, inert atmosphere drying, and air classification yield a fine black powder known as **black mass** (containing 15–30% Ni, 5–15% Co, 3–5% Li, alongside Mn, Fe, Al, Cu, and graphite).

```
+------------------+     +--------------------+     +------------------------+
| Black Mass Feed  | --> | Acid Leach Circuit | --> | Impurity Precipitation |
| (NMC / LFP / LCO)|     | (H2SO4 + H2O2)     |     | (Fe, Al, Cu Removal)   |
+------------------+     +--------------------+     +------------------------+
                                                                |
                                                                v
+------------------+     +--------------------+     +------------------------+
| Battery Salts    | <-- | Selective Solvent  | <-- | Purified Pregnant      |
| Crystallization  |     | Extraction (SX)    |     | Leach Solution (PLS)   |
+------------------+     +--------------------+     +------------------------+
        |
        v
+------------------+
| ZLD Sodium       |
| Sulfate Circuit  |
+------------------+
```

### Hydrometallurgical Extraction Steps

1. **Reductive Acid Leaching:** Black mass is dissolved in sulfuric acid (_H_ 2 _S_ _O_ 4, 2.0–3.5 M) in the presence of a reducing agent such as hydrogen peroxide (_H_ 2_O_ 2, 3–6 vol%) or sulfur dioxide (_S_ _O_ 2). The reductant converts insoluble _M_ 3+/_M_ 4+ species (e.g., _C_ _o_ 3+, _M_ _n_ 4+) to soluble divalent cations (_C_ _o_ 2+, _M_ _n_ 2+, _N_ _i_ 2+):
2 _L_ _i_ _M_ _O_ 2+3_H_ 2 _S_ _O_ 4+_H_ 2_O_ 2⟶2 _M_ _S_ _O_ 4+ _L_ _i_ 2 _S_ _O_ 4+4_H_ 2 _O_ +_O_ 2↑( _M_ = _N_ _i_, _C_ _o_, _M_ _n_)
2. **Impurity Precipitation:** Iron (_F_ _e_ 3+) and Aluminum (_A_ _l_ 3+) are sequentially precipitated as hydroxides or jarosite by adjusting pH to 3.5–4.8 using _N_ _a_ _O_ _H_ or _C_ _a_( _O_ _H_)2, followed by copper cementation or precipitation with sulfide reagents.
3. **Solvent Extraction (SX) & Separation:** The purified solution undergoes multi-stage counter-current liquid-liquid extraction using organophosphoric extractants (such as Cyanex 272, D2EHPA, or PC88A). Manganese, cobalt, and nickel are selectively separated into discrete high-purity aqueous strip liquors:

   - **Nickel Strip Liquor:** _N_ _i_ _S_ _O_ 4=120−160g/L
   - **Cobalt Strip Liquor:** _C_ _o_ _S_ _O_ 4=100−140g/L
   - **Lithium SX Raffinate:** _L_ _i_ 2 _S_ _O_ 4=80−120g/L, containing residual _N_ _a_ 2 _S_ _O_ 4 generated from pH neutralizers.

* * *

## 2\. Thermodynamics, Phase Equilibrium & Crystallization Principles

Each metal salt possesses distinct solubility curves, heat of crystallization, metastable zone widths (MSZW), and polymorphism. Designing an efficient crystallizer requires precise matching of equipment hydraulics to these thermodynamic characteristics.

```
   Solubility (g salt / 100g H2O)
     |
  70 |--------------------------- [NiSO4 - Prograde]
     |                          /
  60 |                         /
     |                        /
  50 |                       /
     |                      /
  40 |---------------------/---- [Na2SO4 - Anhydrous Region]
     |                    /  \
  30 |                   /    \
     |                  /      \ [Na2SO4.10H2O - Decahydrate]
  10 |                 /
   1 |--------------/----------- [Li2CO3 - Retrograde]
     +---------------------------------------- Temperature (°C)
     0       20       40       60       80      100
```

### 2.1 Lithium Carbonate (_L_ _i_ 2 _C_ _O_ 3) Reactive Crystallization

Lithium carbonate exhibits a **retrograde solubility** curve: its solubility in water decreases as temperature increases (1.54 g/100g _H_ 2 _O_ at 0°C down to 0.72 g/100g _H_ 2 _O_ at 100°C).

- **Reaction Logic:** Concentrated lithium sulfate raffinate is reacted at elevated temperatures (85–95°C) with saturated sodium carbonate (_N_ _a_ 2 _C_ _O_ 3) solution:
_L_ _i_ 2 _S_ _O_ 4( _a_ _q_)+ _N_ _a_ 2 _C_ _O_ 3( _a_ _q_)⟶ _L_ _i_ 2 _C_ _O_ 3( _s_)↓+ _N_ _a_ 2 _S_ _O_ 4( _a_ _q_)
- **Thermodynamic Driving Force:** High operating temperatures maximize supersaturation (Δ _C_ = _C_ −_C_ ∗) and precipitation yield while minimizing sodium entrainment.
- **Nucleation Control:** Because reaction kinetics are rapid, primary nucleation can generate micro-fine crystals (<20μm) that trap mother liquor impurities. Draft Tube Baffle (DTB) or Forced Circulation (FC) reactors with localized reagent dosing and high internal turnover rates are mandated to maintain supersaturation within the metastable zone (_S_ <1.05).

### 2.2 Lithium Hydroxide Monohydrate (_L_ _i_ _O_ _H_·_H_ 2 _O_) Evaporative Crystallization

Lithium hydroxide is produced either by causticizing _L_ _i_ 2 _S_ _O_ 4 with _N_ _a_ _O_ _H_/ _C_ _a_( _O_ _H_)2 or via bipolar membrane electrodialysis (BMED), followed by multi-effect or [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) evaporative crystallization.

- **Solubility Characteristics:** Prograde solubility (12.7 g/100g _H_ 2 _O_ at 0°C to 19.1 g/100g _H_ 2 _O_ at 100°C).
- **Boiling Point Rise (BPR):** Concentrated _L_ _i_ _O_ _H_ solutions exhibit an exceptionally high BPR (8.0−14.5°C at 20−25wt% _L_ _i_ _O_ _H_).
- **Thermal Sensitivity:** Operating temperatures must be strictly controlled between 45°C and 65°C under vacuum (70−150mbarA) to ensure the monohydrate phase (_L_ _i_ _O_ _H_·_H_ 2 _O_) crystallizes rather than the anhydrous or carbonate-contaminated forms.
- **Corrosivity:** _L_ _i_ _O_ _H_ slurry at 60°C is highly alkaline and aggressive to silica glass, standard stainless steels, and copper alloys.

### 2.3 Nickel Sulfate Hexahydrate (_N_ _i_ _S_ _O_ 4·6_H_ 2 _O_) Evaporative Crystallization

- **Phase Boundaries:** Nickel sulfate transitions from heptahydrate (_N_ _i_ _S_ _O_ 4·7_H_ 2 _O_) to hexahydrate (_N_ _i_ _S_ _O_ 4·6_H_ 2 _O_) at 53.5°C. Battery precursor manufacturing specifies the tetragonal hexahydrate crystal structure (emerald-green crystals).
- **Crystallization Operating Window:** Evaporative crystallization is conducted at 55−70°C.
- **Density & Viscosity:** Concentrated liquor reaches a specific gravity of 1.55−1.65g/cm3 and a kinematic viscosity >4.5cP near saturation, requiring heavy-duty axial flow pumps for Forced Circulation or OSLO fluidization circuits.

### 2.4 Cobalt Sulfate Heptahydrate (_C_ _o_ _S_ _O_ 4·7_H_ 2 _O_) Vacuum Cooling/Evaporative Crystallization

- **Phase Stability:** Cobalt sulfate crystallizes as the monoclinic heptahydrate (_C_ _o_ _S_ _O_ 4·7_H_ 2 _O_) below 45.1°C, and as the hexahydrate (_C_ _o_ _S_ _O_ 4·6_H_ 2 _O_) above this threshold.
- **Operating Conditions:** Vacuum evaporative crystallization at 38−44°C under 50−75mbarA pressure ensures stable production of red heptahydrate crystals without thermal transformation.

* * *

## 3\. Detailed Mechanical & Process Design Parameters

All crystallizers designed for battery recycling hydrometallurgy must conform to international [pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) and piping standards, while addressing localized corrosion, abrasion, and product purity constraints.

### 3.1 Design Codes and Construction Standards

- **ASME Section VIII, Division 1:** [Pressure vessel](https://semcogroups.com/process/equipment/pressure-vessel) design for crystallizer bodies, vapor separators, and flash chambers.
- **TEMA Class R & C:** Design of tubular heat exchangers (forced circulation heaters and vapor condensers).
- **API 650 & API 2000:** Atmospheric feed/mother liquor [storage tanks](https://semcogroups.com/process/equipment/storage-tank) and venting systems.
- **ASTM B338 / A240:** Material specifications for seamless titanium tubes and corrosion-resistant alloy plates.

```
+----------------------------------------------------------------------------------------------------+
|                         CRYSTALLIZER METALLURGY SELECTION MATRIX                                   |
+--------------------------+-----------------------+------------------------+------------------------+
| Process Stream           | Primary Wetted Alloy  | Secondary Option       | Fasteners & Gaskets    |
+--------------------------+-----------------------+------------------------+------------------------+
| Acidic Leach (H2SO4+Cl-) | Titanium Grade 2 / 12 | Hastelloy C-276        | PTFE / FFKM            |
| LiOH Monohydrate Slurry  | Titanium Grade 2      | Monel 400 / Ni-200     | EPDM / PTFE Envelope   |
| NiSO4 Hexahydrate        | Duplex 2205           | Super Duplex 2507      | Viton / FKM            |
| CoSO4 Heptahydrate       | Duplex 2205           | SS316L (Low Temp)      | EPDM                   |
| Na2SO4 ZLD Loop          | SS316L                | Duplex 2205            | EPDM                   |
+--------------------------+-----------------------+------------------------+------------------------+
```

### 3.2 Material Selection Rationale

1. **Titanium Grade 2 / Grade 12:** Mandatory for _L_ _i_ _O_ _H_ and acidic streams containing residual chlorides (>200ppm). Titanium provides immunity to pitting corrosion, stress corrosion cracking (SCC), and erosion-corrosion from high-density crystal slurries.
2. **Duplex 2205 (UNS S31803) & Super Duplex 2507 (UNS S32750):** The standard specification for _N_ _i_ _S_ _O_ 4 and _C_ _o_ _S_ _O_ 4 evaporators. They offer twice the yield strength of austenitic stainless steels and high Resistance to Pitting (PREN >35 for 2205, PREN >42 for 2507).
3. **Hastelloy C-276 (UNS N10276):** Applied in high-temperature, highly acidic or multi-halide environments where stainless steels and titanium experience crevice corrosion.
4. **Surface Finish & Electropolishing:** Internal vessel walls in contact with slurry must be polished to _R_ _a_ ≤0.4μm (180–240 grit) and passivated. Smooth surfaces prevent crystal nucleation on vessel walls, significantly reducing wall scaling and lengthening continuous campaign run times between Clean-in-Place ( [CIP](https://semcogroups.com/process/equipment/cip-system)) washdowns.

### 3.3 Agitation and Fluid Dynamics

- **[Agitator](https://semcogroups.com/process/equipment/agitator) Type:** Low-shear, high-efficiency axial flow hydrofoil impellers (e.g., SEMCO Sabrecrop or 4-blade pitched turbines).
- **Tip Speed Limits:** Tip speed is strictly limited to 2.5−4.2m/s to prevent mechanical attrition (crystal fracturing) of large crystals (_d_ 50>300μm).
- **Draft Tube Hydraulics:** Internal velocity within the draft tube is maintained between 0.8 and 1.4m/s to maintain suspension without causing secondary nucleation.

### 3.4 Vapor Separator and Demister Engineering

- **Superficial Vapor Velocity (_v_ _v_):** Designed using the Souders-Brown equation:
_v_ _m_ _a_ _x_=_K_ _S_ _B_√ρ_L_−ρ_v_ρ_v_
Where _K_ _S_ _B_=0.045−0.065m/s for low-entrainment evaporative crystallizers.
- **Mist Elimination:** Dual-stage entrainment removal consisting of a lower vane-type chevron mist eliminator followed by a multi-layer mesh pad (Hastelloy C-276 or Titanium wire) achieves droplet carryover <5mg/m3, protecting down-stream MVR compressors from liquid impingement damage.

* * *

## 4\. Thermodynamic Sizing Equations & Kinetic Logic

The design of industrial battery salt crystallizers requires coupling population balance kinetics with rigorous energy and mass balances.

```
          SUPERSATURATION & POPULATION BALANCE LOGIC

       [ Feed Solution ]
              |
              v
   +---------------------+
   | Evaporation / Cold  | ---> Supersaturation Delta C = C - C*
   | Flash Separation    |
   +---------------------+
              |
              +-----------------------+
              |                       |
              v                       v
     [ Primary Nucleation ]  [ Crystal Growth (G) ]
     B0 = kn * MT^j * dC^b   dL/dt = Kg * dC^g
              |                       |
              +-----------+-----------+
                          |
                          v
               [ Population Density n(L) ]
               n(L) = n0 * exp(-L / G*tau)
```

### 4.1 Population Balance Model (MSMPR Framework)

For a continuous Mixed Suspension, Mixed Product Removal (MSMPR) crystallizer at steady state, assuming size-independent growth rate (_G_) and negligible attrition:

_d_ _n_( _L_)_d_ _L_+_n_( _L_)_G_·τ=0

Integrating with boundary condition _n_(0)=_n_ 0 (nucleation density):

_n_( _L_)=_n_ 0exp(−_L__G_·τ)

Where:

- _n_( _L_): Population density of crystals at size _L_ (number of crystals/m3·m)
- _n_ 0: Nuclei density (number/m4)
- _G_: Linear crystal growth rate (m/s)
- τ: Mean retention time in crystallizer vessel (s), τ=_V_ _v_ _e_ _s_ _s_ _e_ _l_/_Q_ _p_ _r_ _o_ _d_ _u_ _c_ _t_
- _L_: Crystal characteristic length (m)

### 4.2 Nucleation Rate Equation

The overall nucleation rate _B_ 0 (number/m3·s) combines primary and secondary (contact) nucleation:

_B_ 0=_n_ 0· _G_ =_k_ _n_·_M_ _j__T_·(Δ _C_)_b_

Where:

- _k_ _n_: Empirical nucleation rate constant
- _M_ _T_: Suspension density (solids concentration in slurry, kg/m3)
- _j_: Suspension density exponent (typically 0.8−1.5 for secondary nucleation)
- Δ _C_: Solute supersaturation (_C_ −_C_ ∗, kg/m3)
- _b_: Order of nucleation (1.5−3.5)

### 4.3 Boiling Point Rise (BPR) Determination

Boiling point rise directly impacts the available thermal driving force in MVR and [multi-effect evaporators](https://semcogroups.com/process/equipment/multi-effect-evaporator):

Δ_T_ _B_ _P_ _R_=_K_ _b_· _m_· _i_·γ±

Where:

- _K_ _b_: Ebullioscopic constant of water (0.512°C·kg/mol)
- _m_: Molality of dissolved battery salt (mol/kg)
- _i_: van 't Hoff factor (ion dissociation constant)
- γ±: Mean ionic activity coefficient at high ionic strength

For concentrated _L_ _i_ _O_ _H_ (20wt%) and _N_ _i_ _S_ _O_ 4 (35wt%), empirical Dühring plot correlations are integrated into the process design matrix:

_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _s_ _o_ _l_ _u_ _t_ _i_ _o_ _n_= _a_·_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _w_ _a_ _t_ _e_ _r_+ _b_

### 4.4 Mechanical Vapor Recompression (MVR) Energy Balance

MVR technology re-compresses the flash vapor generated in the crystallizer, raising its saturation pressure and temperature so it can be re-used as the heating steam in the shell side of the forced circulation heater.

```
       +-------------------------------------------------------------+
       |                  MVR THERMODYNAMIC LOOP                     |
       +-------------------------------------------------------------+

             Vapor @ P1, T1 (from Crystallizer Head)
                       |
                       v
         +---------------------------+
         | High-Efficiency Blower /  | <--- Electrical Shaft Power (Wcomp)
         | Turbo Compressor          |
         +---------------------------+
                       |
                       v
             Recompressed Vapor @ P2, T2 (Higher Pressure/Temp)
                       |
                       v
         +---------------------------+
         | Shell-Side Heater /       | ---> Latent Heat Transfer (Qevap)
         | Tube-Side Slurry Loop     |      to Recirculating Slurry
         +---------------------------+
                       |
                       v
             Clean Distillate Condensate
```

- **Thermal Duty Required (_Q_ _e_ _v_ _a_ _p_):** _Q_ _e_ _v_ _a_ _p_=_m__e_ _v_ _a_ _p_·Δ_H_ _v_ _a_ _p_
- **Isentropic/Polytropic Compressor Power Requirement (_W_ _c_ _o_ _m_ _p_):** _W_ _c_ _o_ _m_ _p_=_m__v_ _a_ _p_·_C_ _p_·_T_ _i_ _n_η_p_ _o_ _l_ _y_\[(_P_ _o_ _u_ _t__P_ _i_ _n_)γ−1γ−1\]

Where:

- _m__v_ _a_ _p_: Mass flow rate of evaporated vapor (kg/s)
- _C_ _p_: Specific heat ratio of water vapor (kJ/kg·K)
- _T_ _i_ _n_: Inlet vapor absolute temperature (K)
- _P_ _i_ _n_,_P_ _o_ _u_ _t_: Suction and discharge absolute pressures (kPa)
- γ: Isentropic expansion factor coefficient (_C_ _p_/_C_ _v_≈1.33 for steam)
- η_p_ _o_ _l_ _y_: Polytropic efficiency of turbocompressor (0.75−0.83)

* * *

Forced circulation evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Lithium%2C%20Nickel%20%26%20Cobalt%20Salt%20Recovery%20Crystallizers%20for%20EV%20) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Lithium%2C%20Nickel%20%26%20Cobalt%20Salt%20Recovery%20Crystallizers%20for%20EV%20Battery%20Recycling.)

## 5\. Crystallizer Technology Selection Matrix

Choosing the appropriate crystallizer geometry is critical for meeting specific crystal size distribution (_d_ 50), controlling scale build-up, and managing capital/operational expenses.

| Engineering Parameter | Forced Circulation (FC) Crystallizer | Draft Tube Baffle (DTB) Crystallizer | OSLO Fluidized Bed Crystallizer |
| --- | --- | --- | --- |
| **Primary Supersaturation Mechanism** | Flash Evaporation / Thermal Concentration | Vapor Flash + Internal Liquid Circulation | Surface Evaporation + External Clarified Liquor Circulation |
| **Crystal Size Distribution (_d_ 50)** | Fine to Medium (150−350μm) | Coarse (350−700μm) | Very Coarse (600−1500μm) |
| **Internal Fines Dissolution** | Limited (Requires external loop) | Integrated internal settling zone & fines removal | Inherent (Dissolution via fluidization classification) |
| **Slurry Density Capability** | High (20−40wt%) | Moderate to High (15−30wt%) | Low to Moderate (10−20wt%) |
| **Fouling & Scaling Resistance** | Excellent (High tube velocity 1.8−2.5m/s) | Good (Requires periodic CIP) | Moderate (Prone to wall scaling near flash boundary) |
| **Power Consumption (Specific kW·h/t)** | Low to Moderate | Moderate | Moderate to High |
| **Footprint Requirement** | Compact | Moderate Height | Extremely Tall Vertical Profile |
| **Battery Salt Applicability** | **Ideal:** _L_ _i_ 2 _C_ _O_ 3, _N_ _a_ 2 _S_ _O_ 4 ZLD Brines | **Ideal:** _L_ _i_ _O_ _H_·_H_ 2 _O_, _N_ _i_ _S_ _O_ 4·6_H_ 2 _O_ | **Ideal:** High-purity _C_ _o_ _S_ _O_ 4·7_H_ 2 _O_, Large-grain _N_ _i_ _S_ _O_ 4 |

* * *

## 6\. Zero Liquid Discharge (ZLD) Integration & Mother Liquor Recirculation

A sustainable battery recycling facility operates under a **Zero Liquid Discharge (ZLD)** mandate. After recovering primary battery salts (_N_ _i_, _C_ _o_, _L_ _i_), the remaining mother liquor and solvent extraction raffinate streams contain significant concentrations of sodium sulfate (_N_ _a_ 2 _S_ _O_ 4) or ammonium sulfate (( _N_ _H_ 4)2 _S_ _O_ 4), generated from pH neutralization steps.

```
       +-------------------------------------------------------------+
       |               ZLD CLOSED LOOP FLOW DIAGRAM                  |
       +-------------------------------------------------------------+

  SX Raffinate (Na2SO4 rich)
            |
            v
  +-------------------+      Clean Distillate Condensate (< 5 uS/cm)
  | MVR Na2SO4        | ------------------------------------+
  | Crystallizer      |                                     |
  +-------------------+                                     |
            |                                               |
            v (Anhydrous Na2SO4 Salt)                       v
  +-------------------+                          +--------------------+
  | Solid/Liquid      |                          | Plant Process      |
  | Separation        |                          | Water Reuse        |
  | (Pusher Centrifuge|                          | (Leach / Washing)  |
  +-------------------+                          +--------------------+
            |
            v
  Mother Liquor Purge Stream ---> Bleed to Secondary Impurity Scavenging
```

### 6.1 Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4) Recovery Loop

- **Thermodynamics:** Sodium sulfate exhibits a phase transition at 32.4°C. Below 32.4°C, it crystallizes as decahydrate (Glauber's Salt, _N_ _a_ 2 _S_ _O_ 4·10_H_ 2 _O_), which requires high thermal energy to melt and dewater. Above 32.4°C, it crystallizes directly as anhydrous _N_ _a_ 2 _S_ _O_ 4 (Thenardite).
- **MVR Configuration:** Operating an MVR Forced Circulation Crystallizer at 75−90°C precipitates anhydrous _N_ _a_ 2 _S_ _O_ 4, which is dewatered via a two-stage pusher centrifuge to <2% moisture. The dried salt is sold as a byproduct to detergent and glass manufacturing industries.

### 6.2 Mother Liquor Purge & Impurity Accumulation Management

Continuous recirculation of mother liquor concentrates non-crystallizing impurity ions (e.g., _K_ +, _M_ _g_ 2+, _C_ _a_ 2+, organophosphoric SX breakdown products).

- **Bleed Ratio Logic:** A controlled purge stream (3−8% of crystallizer feed rate) is withdrawn continuously to maintain total impurity concentration below critical thresholds:
_C_ _i_ _m_ _p_ _u_ _r_ _i_ _t_ _y_, _s_ _t_ _e_ _a_ _d_ _y_ − _s_ _t_ _a_ _t_ _e_=_C_ _i_ _m_ _p_ _u_ _r_ _i_ _t_ _y_, _f_ _e_ _e_ _d__R_ _b_ _l_ _e_ _e_ _d_+(1−_R_ _b_ _l_ _e_ _e_ _d_)·_K_ _d_ _i_ _s_ _t_ _r_ _i_ _b_ _u_ _t_ _i_ _o_ _n_
Where _K_ _d_ _i_ _s_ _t_ _r_ _i_ _b_ _u_ _t_ _i_ _o_ _n_ is the crystal inclusion coefficient (<0.001 for well-formed crystals).
- **Purge Treatment:** The purge stream is processed in a secondary high-temperature [Agitated Thin Film Dryer](https://semcogroups.com/process/equipment/atfd) (ATFD) or mixed salt crystallizer to isolate solid waste and preserve water recovery.

### 6.3 Condensate Polishing Loop

Vapor condensates from MVR crystallizers are collected and passed through a dual-bed Ion Exchange (IX) or Electrodeionization (EDI) unit. Clean condensate with conductivity <5μS/cm is recycled back to the upstream leaching and crystal washing stages, achieving zero liquid discharge.

* * *

## 7\. Real-World Engineering Case Study: 15,000 TPA Black Mass Facility

### 7.1 Plant Basis of Design

- **Facility Capacity:** Processing 15,000 Metric Tons Per Annum (TPA) of NMC-622 black mass.
- **Hydrometallurgical Stream:** Pregnant Leach Solution (PLS) post-SX separation.
- **Target Products:**

1. Battery-grade Nickel Sulfate Hexahydrate (_N_ _i_ _S_ _O_ 4·6_H_ 2 _O_) crystals: 12,500 TPA
2. Battery-grade Lithium Carbonate (_L_ _i_ 2 _C_ _O_ 3) crystals: 2,100 TPA
3. Anhydrous Sodium Sulfate (_N_ _a_ 2 _S_ _O_ 4) byproduct: 16,800 TPA

```
+----------------------------------------------------------------------------------------------------+
|                         MASS & ENERGY BALANCE SUMMARY (NiSO4 MVR LOOP)                             |
+------------------------------------+-----------------------+---------------------------------------+
| Parameter                          | Value                 | Unit                                  |
+------------------------------------+-----------------------+---------------------------------------+
| Crystallizer Feed Flow Rate        | 18.5                  | m³/h                                  |
| Feed Concentration (NiSO4)         | 28.0                  | wt%                                   |
| Operating Temperature              | 62.0                  | °C                                    |
| Operating Vacuum Pressure          | 165                   | mbarA                                 |
| Water Evaporation Rate             | 11.8                  | t/h                                   |
| Slurry Recirculation Rate          | 2,800                 | m³/h                                  |
| MVR Compressor Electrical Power    | 465                   | kW                                    |
| Specific Energy Consumption        | 39.4                  | kW·h / m³ water evaporated            |
| Heat Exchanger Area (Duplex 2205) | 385                   | m²                                    |
| Mean Crystal Size (d50)            | 480                   | µm                                    |
| Product Salt Purity                | 99.92                 | wt% NiSO4·6H2O                        |
+------------------------------------+-----------------------+---------------------------------------+
```

### 7.2 System Sizing Calculation Example (_N_ _i_ _S_ _O_ 4·6_H_ 2 _O_ Crystallizer)

1. **Volumetric Heat Exchanger Sizing:** _Q_ _d_ _u_ _t_ _y_=_m__e_ _v_ _a_ _p_·Δ_H_ _v_ _a_ _p_=(11800kg/h3600)×2353kJ/kg=7712kW
Given overall heat transfer coefficient _U_ =1650W/m2·K for Duplex 2205 tubes at _v_ _t_ _u_ _b_ _e_=2.1m/s, and logarithmic mean temperature difference Δ_T_ _L_ _M_ _T_ _D_=12.1°C:
_A_ _h_ _e_ _a_ _t_ _e_ _r_=_Q__U_·Δ_T_ _L_ _M_ _T_ _D_=7712×1031650×12.1=386.3m2⇒Selected: 385m2

2. **Vapor Separator Vessel Sizing:**
Vapor density at 62°C, 165 mbarA: ρ_v_=0.122kg/m3; Slurry liquid density: ρ_L_=1580kg/m3.
Max allowable vapor velocity (_K_ _S_ _B_=0.055):
_v_ _m_ _a_ _x_=0.055√1580−0.1220.122=6.25m/s
Volumetric vapor flow rate:
_V_ _v_=11800kg/h3600×0.122kg/m3=26.87m3/s
Cross-sectional vessel area required:
_A_ _v_ _e_ _s_ _s_ _e_ _l_=_V_ _v__v_ _m_ _a_ _x_·Safety Factor (0.7)=26.876.25×0.7=6.14m2
Vessel Internal Diameter (_D_ _i_ _n_ _t_):
_D_ _i_ _n_ _t_=√4×6.14π=2.79m⇒Standard Shell ID: 2800mm


* * *

## 8\. Engineering Best Practices & Operational Control Strategies

To guarantee target crystal purity and eliminate continuous operational downtime caused by scaling, modern crystallizer circuits integrate advanced process control loops.

```
       +-------------------------------------------------------------+
       |               ADVANCED PROCESS CONTROL LOOP                 |
       +-------------------------------------------------------------+

  Crystallizer Slurry Body
        |
        v
  +--------------------+       Inline FBRM Probe
  | Focused Beam       | -----------------------------------+
  | Reflectance (FBRM) |                                    |
  +--------------------+                                    |
        |                                                   v
        v (Real-time Chord Length Distribution)    +------------------+
  +--------------------+                           | Advanced DCS /   |
  | Fine Crystal       | <------------------------ | PLC Controller   |
  | Dissolution Loop   | (Adjust Steam / Recycle)  +------------------+
  +--------------------+                                    |
        |                                                   v
        +---------------------------------------------------+
```

### 8.1 Fines Dissolution & Classification Loops

- **Operational Challenge:** Excessive generation of micro-fines (<50μm) starves the growth of larger crystals, increasing mother liquor retention during centrifugation and reducing overall product purity.
- **Solution:** An external fines dissolution loop withdraws clarified liquor from an internal annular baffle zone, pumps it through a secondary shell-and-tube heater (Δ _T_ =+2−4°C) to dissolve sub-micron nuclei, and recycles the heated liquor back to the crystallizer body.

### 8.2 Scale Mitigation & CIP Design

- **Automated Anti-Scalant Dosing:** Dosing micro-quantities (2−8ppm) of acrylic acid/sulfonate copolymers disrupts crystal lattice growth on metallic surfaces without contaminating the final battery-grade salt.
- **Dual-Train Redundancy:** Critical forced circulation heat exchangers are installed with 2x100% duty isolation valves. While Train A operates, Train B undergoes automated Clean-in-Place (CIP) using an acidic (0.5wt% _H_ _N_ _O_ 3) or warm condensate flush to remove scale deposits without halting plant production.

### 8.3 Advanced Instrumentation & PAT Tools

- **Process Analytical Technology (PAT):** In-situ **Focused Beam Reflectance Measurement (FBRM)** probes continuously measure chord length distributions in real time, detecting secondary nucleation spikes before visible changes occur in density meters.
- **Density & Solids Measurement:** Dual-radiometric or Coriolis density meters monitor slurry solids content (15−30wt%) to dynamically modulate the bottom discharge pump speed, maintaining a constant steady-state bed height and residence time (τ).

* * *

## 9\. Conclusion

The design of crystallization systems for EV battery recycling hydrometallurgy represents a sophisticated confluence of multi-component solution thermodynamics, precision metallurgy, fluid mechanics, and energy recovery engineering. By pairing low-shear Draft Tube Baffle (DTB) or Forced Circulation (FC) geometries with high-efficiency [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) drives, engineering teams can achieve exceptional energy performance (<40kW·h/m3 water evaporated) while reliably precipitating battery-grade _L_ _i_ 2 _C_ _O_ 3, _L_ _i_ _O_ _H_·_H_ 2 _O_, _N_ _i_ _S_ _O_ 4·6_H_ 2 _O_, and _C_ _o_ _S_ _O_ 4·7_H_ 2 _O_ salts exceeding 99.9% purity. Integrating closed-loop Zero Liquid Discharge (ZLD) sodium sulfate recovery circuits ensures that modern recycling facilities achieve full environmental compliance while maximizing critical material circularity.

## Frequently asked questions

Who manufactures forced circulation evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds forced circulation evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Lithium RecoveryBattery RecyclingCrystallizationZero Liquid DischargeHydrometallurgy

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

[Forced Circulation EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/forced-circulation-evaporator) [CrystalliserView specifications and request a quote](https://semcogroups.com/process/equipment/crystalliser) [Agitated Thin Film Dryer (ATFD)View specifications and request a quote](https://semcogroups.com/process/equipment/atfd)

## Free tools for this topic

[ZLD plant sizing estimatorFrom effluent flow and TDS to RO reject, evaporator load, salt generated and daily running cost.](https://semcogroups.com/tools/zld-plant-estimator)

## Related Engineering Articles

- [Black Mass Leaching Plant Design After India's Export Ban](https://semcogroups.com/blog/black-mass-leaching-plant-design-india)
- [CETP Zero Liquid Discharge Design Standards for Industrial Parks](https://semcogroups.com/blog/zld-for-chemical-industrial-parks-common-effluent)
- [FGD Blowdown Treatment & ZLD Engineering in Power Stations](https://semcogroups.com/blog/zld-for-power-plant-flue-gas-desulfurization)
- [Agitated Thin Film Dryer vs. Spray Dryer for ZLD Solid Recovery: Engineering Buyer's Guide](https://semcogroups.com/blog/atfd-vs-spray-dryer-for-salt-recovery)

[Original page](https://semcogroups.com/blog/crystallization-systems-for-lithium-battery-recycling)
