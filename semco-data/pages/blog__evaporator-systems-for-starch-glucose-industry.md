[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Continuous Evaporators for Liquid Glucose & Sorbitol Processing

22 July 202616 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

SEMCO designs and builds this

[Pulse Jet Bag Filter manufacturer in Pune, India](https://semcogroups.com/process/equipment/bag-filter)

Specifications, sizes we build, and a budget quote for your duty.

[View Pulse Jet Bag Filter](https://semcogroups.com/process/equipment/bag-filter)

In this article

01. [Process Overview: Maize Starch Hydrolysis to Liquid Glucose & Sorbitol](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#process-overview-maize-starch-hydrolysis-to-liquid-glucose-s)
02. [Thermodynamics, Film Dynamics & Mass Balance Logic](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#thermodynamics-film-dynamics-mass-balance-logic)
03. [Color Degradation Control & Thermal Kinetics](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#color-degradation-control-thermal-kinetics)
04. [Sorbitol Evaporation vs. Liquid Glucose Evaporation](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#sorbitol-evaporation-vs-liquid-glucose-evaporation)
05. [Sanitary Mechanical & Equipment Design Parameters](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#sanitary-mechanical-equipment-design-parameters)
06. [Selection Matrix & Technology Comparison](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#selection-matrix-technology-comparison)
07. [Real-World Case Example & Performance Data](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#real-world-case-example-performance-data)
08. [Engineering Guidelines & Best Practices](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#engineering-guidelines-best-practices)
09. [Conclusion](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#conclusion)
10. [Frequently asked questions](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry#faq)

The industrial refinement of maize starch into value-added sweeteners—specifically **Liquid Glucose (Dextrose Equivalent DE 38–42, DE 55, and High Maltose syrups)** and **Sorbitol (_C_ 6_H_ 14_O_ 6)**—requires massive volumetric water removal while maintaining pristine product purity. Raw starch hydrolysate exiting the enzymatic saccharification stage typically enters at a dry solid (DS) concentration of **30% to 35% Brix**. To yield commercial-grade syrups or hydrogenation feedstocks, this liquid must be concentrated to **75–85% Brix** (for liquid glucose) or **70% DS** (for commercial sorbitol).

Because hydrolysate solutions contain reactive reducing sugars and amino nitrogen compounds, thermal exposure triggers rapid **Maillard reactions, caramelization, and enzyme-driven reversion**. Achieving high evaporation rates without incurring severe color degradation (ICUMSA increase), taste off-notes, or hydroxymethylfurfural (HMF) formation requires continuous, low-temperature, ultra-short residence time evaporation.

This guide details the process thermodynamics, falling film hydraulics, sanitary mechanical design, color degradation kinetics, and enzyme inactivation integration necessary to engineer continuous evaporator systems for the starch glucose and polyol industries.

* * *

## 1\. Process Overview: Maize Starch Hydrolysis to Liquid Glucose & Sorbitol

The production chain from raw maize starch to purified liquid glucose and sorbitol dictates the operational duty and thermal constraints of the evaporator plant:

```
Maize Starch Slurry (30–35% DS)
        │
        ▼
 Enzymatic Liquefaction (α-Amylase, 95–105°C, DE 10–14)
        │
        ▼
 Saccharification (Glucoamylase / Maltogenic Amylase, 60–62°C)
        │
        ▼
 Raw Hydrolysate (DE 42 / High Maltose, 30–35°Brix)
        │
        ▼
 Continuous HTST Enzyme Inactivation & Filtration (Rotary Vacuum / Membrane)
        │
        ▼
 Multi-Effect / MVR Falling Film Evaporator (30°Brix ──► 75–85°Brix Glucose)
        │
        ├────────────────────────────────────────┐
        ▼                                        ▼
 Commercial Liquid Glucose (82–85°Brix)    Dextrose Monohydrate Hydrolysate (96% Dextrose)
                                                 │
                                                 ▼
                                  High-Pressure Catalytic Hydrogenation (Ni/Ru Catalyst, 100–140°C, 50–100 bar H₂)
                                                 │
                                                 ▼
                                  Raw Sorbitol Solution (40–45% DS)
                                                 │
                                                 ▼
                                  Ion Exchange & Activated Carbon Polishing
                                                 │
                                                 ▼
                                  Falling Film / ATFE Sorbitol Concentrator (70% DS Sorbitol)
```

1. **Liquefaction & Saccharification:** Maize starch granule slurry (∼32 wt%) is gelatinized and thermally cleaved using thermostable α-amylase at 95−105°C to produce a liquefaction syrup of 10−14 DE. Subsequent saccharification with glucoamylase or pullulanase yields dextrose or maltose-rich syrups at 30−35 wt% solids.
2. **Enzyme Inactivation & Pre-Evaporation Filtration:** Residual active enzymes must be irreversibly denatured via High-Temperature Short-Time (HTST) thermal treatment to lock the sugar spectrum (DE profile) before filtration (rotary vacuum precoat or crossflow ceramic membranes) removes insoluble proteins and lipids.
3. **Primary Evaporation (Liquid Glucose):** The clarified hydrolysate is concentrated from 30−35°Brix to 75−85°Brix in a multi-effect or [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR) [falling film evaporator](https://semcogroups.com/process/equipment/falling-film-evaporator) train.
4. **Sorbitol Production (Catalytic Hydrogenation & Secondary Evaporation):** For sorbitol manufacturing, high-purity dextrose syrup (96% D-Glucose) undergoes catalytic liquid-phase hydrogenation over Raney Nickel or Ruthenium catalysts at 100−140°C and 50−100 bar _H_ 2. The resulting sorbitol liquor (∼40−45% DS) is ion-exchanged and concentrated in a dedicated sanitary falling film evaporator to the standard 70% DS commercial specification.

* * *

## 2\. Thermodynamics, Film Dynamics & Mass Balance Logic

### 2.1 Mass and Energy Balance Equations

For a continuous _N_-effect falling film evaporator receiving a feed mass flow rate _F_ (kg/h) at initial solids fraction _X_ _f_, concentrating to final product flow _P_ (kg/h) at solids fraction _X_ _p_, the total evaporation duty _V_ _t_ _o_ _t_ _a_ _l_ (kg/h) is governed by:

_V_ _t_ _o_ _t_ _a_ _l_= _F_ − _P_ = _F_(1−_X_ _f__X_ _p_)

For a glucose evaporator concentrating 50,000 kg/h of hydrolysate from 30°Brix (_X_ _f_=0.30) to 82°Brix (_X_ _p_=0.82):

_P_ =50,000×0.300.82=18,292.7 kg/h product

_V_ _t_ _o_ _t_ _a_ _l_=50,000−18,292.7=31,707.3 kg/h water evaporated

The total thermal energy requirement _Q_ _t_ _o_ _t_ _a_ _l_ (kW) across _N_ effects, incorporating specific enthalpy of evaporation Δ_H_ _v_ _a_ _p_, _i_ and sensible heat loads, is expressed as:

_Q_ _t_ _o_ _t_ _a_ _l_= _F_·_C_ _p_·(_T_ _b_ _o_ _i_ _l_,1−_T_ _f_ _e_ _e_ _d_)+∑_N__i_ =1_V_ _i_·Δ_H_ _v_ _a_ _p_, _i_

where _C_ _p_ is the specific heat capacity of the hydrolysate solution (kJ/kg·K), modeled empirically as a function of temperature _T_ (°C) and dry solids fraction _X_:

_C_ _p_=4.184−2.29 _X_ +0.0054 _T_\[kJ/kg·K\]

* * *

### 2.2 Boiling Point Elevation (BPE) & Viscosity Dynamics

Sugar and polyol solutions exhibit significant thermodynamic non-ideality. Boiling Point Elevation (BPE=_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _s_ _o_ _l_ _u_ _t_ _i_ _o_ _n_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _p_ _u_ _r_ _e_ _w_ _a_ _t_ _e_ _r_) reduces the effective temperature driving force (Δ_T_ _e_ _f_ _f_) across evaporator effects.

For D-glucose and sorbitol solutions, BPE is calculated using a modified Norrish/Dühring relationship:

BPE=_a_ 1(_X_1− _X_)+_a_ 2(_X_1− _X_)2(_T_ _a_ _b_ _s_373.15)2

Where _X_ is the mass fraction of solids, _T_ _a_ _b_ _s_ is absolute boiling temperature in Kelvin, and empirical parameters for starch derivatives are:

- **Liquid Glucose (42 DE):** _a_ 1=0.42°C, _a_ 2=0.85°C
- **Sorbitol (70% DS):** _a_ 1=0.58°C, _a_ 2=1.12°C

At 82°Brix liquid glucose boiling under 200 mbar(a) (_T_ _s_ _a_ _t_=60.1°C), the BPE reaches **4.5°C to 6.2°C**.

```
Viscosity (cP) vs. Concentration (°Brix) at 60°C
 200 ┼                                                   * (82°Brix: ~160 cP)
     │                                                 *
 150 ┼                                                *
     │                                              *
 100 ┼                                            *
     │                                        *
  50 ┼                                *
     │                    *
   0 ┼───*────────*───────┴───────────────┴───────────────┴───────────────
      30°Brix  45°Brix  60°Brix        70°Brix         80°Brix
```

Viscosity μ increases exponentially with concentration:

- At 30°Brix (60°C): μ≈1.8 cP
- At 65°Brix (60°C): μ≈18.5 cP
- At 82°Brix (60°C): μ≈140−180 cP

This exponential rise in viscosity reduces the falling film liquid Reynolds number, causing a transition from turbulent/wavy-laminar flow down to thick laminar flow in the final effect.

* * *

### 2.3 Falling Film Hydraulics & Minimum Wetting Rate (Γ_m_ _i_ _n_)

To prevent film breakdown, surface tension-driven dewetting (Marangoni instability), and localized dry spots, the liquid loading rate per unit wetted perimeter (Γ, kg/m·s) must exceed the critical minimum wetting rate (Γ_m_ _i_ _n_):

Γ=_m__l_ _i_ _q_ _u_ _i_ _d_π·_d_ _i_·_N_ _t_ _u_ _b_ _e_ _s_

Γ_m_ _i_ _n_=1.45(ρ·σ3_g_·μ)1/5· _R_ _e_ 1/9_c_ _r_ _i_ _t_

Where:

- _m__l_ _i_ _q_ _u_ _i_ _d_ = Liquid mass flow entering tube top (kg/s)
- _d_ _i_ = Tube internal diameter (m)
- _N_ _t_ _u_ _b_ _e_ _s_ = Number of tubes per pass
- σ = Surface tension (N/m)
- ρ = Liquid density (kg/m3)
- _g_ = Gravitational acceleration (9.81 m/s2)

> \[!IMPORTANT\]
> For high-viscosity glucose syrups (>75°Brix), Γ_m_ _i_ _n_ increases to **0.045−0.065 kg/m·s** (equivalent to ∼2,000−2,800 kg/h per meter of tube perimeter). In final effects where net liquid volume shrinks dramatically due to water removal, **forced recirculation pumps** must be integrated to re-inject concentrated bottom product into the top distributor header, maintaining Γ>Γ_m_ _i_ _n_.

#### Film Thickness (δ) and Residence Time (τ)

Under gravity-driven film flow along vertical tubes of length _L_, the local film thickness δ and mean velocity _u_ _f_ are:

δ=(3μΓρ2 _g_)1/3

_u_ _f_=Γρδ=(ρ _g_ Γ23μ)1/3

The hydraulic residence time per pass τ through an 8-meter tube is:

τ=_L__u_ _f_= _L_·(3μρ _g_ Γ2)1/3

For a typical 38 mm OD×1.6 mm wall SS316L tube of length _L_ =10 m operating at 60°Brix (μ=0.012 Pa·s, ρ=1280 kg/m3, Γ=0.05 kg/m·s):

δ=(3×0.012×0.0512802×9.81)1/3=4.82×10−4 m=0.482 mm

_u_ _f_=0.051280×0.482×10−3=0.81 m/s

τ=10 m0.81 m/s≈12.3 seconds

This ultra-short single-pass exposure time (<15 seconds) is what enables thermal concentration without color development.

* * *

### 2.4 Heat Transfer Coefficient (_U_) Profiles

The overall heat transfer coefficient _U_ (W/m2·K) varies across evaporator effects due to rising viscosity and falling film thermal conductivity:

1_U_=1_h_ _s_ _h_ _e_ _l_ _l_+_x_ _w__k_ _w_+1_h_ _f_ _i_ _l_ _m_+_R_ _f_, _i_ _n_+_R_ _f_, _o_ _u_ _t_

The boiling inside film heat transfer coefficient _h_ _f_ _i_ _l_ _m_ for wavy-laminar falling films is evaluated via the Chun-Seban correlation:

_h_ _f_ _i_ _l_ _m_=0.822·_k_ _L_(ρ2 _g_μ2)1/3 _R_ _e_ −0.22_f_( _R_ _e_ _f_<5.2 _R_ _e_ _c_ _r_ _i_ _t_)

_h_ _f_ _i_ _l_ _m_=0.0038·_k_ _L_(ρ2 _g_μ2)1/3 _R_ _e_ 0.4_f_ _P_ _r_ 0.65_L_( _R_ _e_ _f_>5.2 _R_ _e_ _c_ _r_ _i_ _t_)

| Effect / Stage | Solution State | Concentration (°Brix) | Operating Temp (°C) | Viscosity (cP) | Overall _U_ (W/m2·K) |
| --- | --- | --- | --- | --- | --- |
| **Effect 1 (Steam/TVR)** | Raw Hydrolysate | 30 ──► 42 | 88 – 92 | 1.2 – 1.8 | **2,400 – 2,800** |
| **Effect 2** | Intermediate | 42 ──► 54 | 76 – 80 | 3.5 – 6.0 | **1,800 – 2,200** |
| **Effect 3** | Intermediate | 54 ──► 66 | 66 – 70 | 12.0 – 22.0 | **1,300 – 1,600** |
| **Effect 4 (Vacuum)** | High Concentrate | 66 ──► 78 | 54 – 58 | 45.0 – 85.0 | **800 – 1,100** |
| **Finisher / MVR Pass** | Final Syrup | 78 ──► 84 | 48 – 52 | 120.0 – 180.0 | **500 – 750** |

* * *

## 3\. Color Degradation Control & Thermal Kinetics

### 3.1 Maillard Reaction & Caramelization Mechanisms

Color formation in starch hydrolysates is governed by two parallel non-enzymatic browning pathways:

1. **Maillard Reaction:** Nucleophilic condensation between reducing sugar carbonyl groups (D-glucose, maltose) and free amino groups (−NH2) from trace solubilized corn proteins (gluten residual), forming nitrogenous polymers (melanoidins).
2. **Thermal Caramelization:** Enolization, dehydration, and dicarbonyl fragmentation of D-glucose at elevated temperatures (>70°C), generating isosaccharinic acids, formic acid, and chromophores.

```
                  [Reducing Sugars + Amino Acids]
                                │
                                ▼  (Maillard Reaction, k_M)
                      Amadori Rearrangement
                                │
                                ▼
                   3-Deoxyglucosone / Fission Products
                                │
                                ▼
                       HMF (Hydroxymethylfurfural)
                                │
                                ▼
                  Melanoidin Pigments (Yellow/Brown Color)
```

The rate of color accumulation _C_ _c_ _o_ _l_ _o_ _r_ (expressed in ICUMSA units or Absorbance at 420 nm) follows pseudo-first-order kinetics:

_d_ _C_ _c_ _o_ _l_ _o_ _r__d_ _t_=_k_ 0·exp(−_E_ _a__R_ _T_)·\[_C_ _s_ _o_ _l_ _i_ _d_ _s_\]α·\[pH−pH0\]β

Where:

- _E_ _a_ = Activation energy for browning (∼125−140 kJ/mol)
- _R_ = Universal gas constant (8.314 J/mol·K)
- _T_ = Absolute temperature (K)
- pH = Operating pH (optimally maintained at **4.5−5.2** to retard Maillard condensation)

> \[!CAUTION\]
> Because _E_ _a_ is exceptionally high, a **10°C increase in product temperature accelerates color formation by a factor of 3.2 to 3.8**. Consequently, high-concentration finishing effects MUST operate under deep vacuum (70−120 mbar(a)) to suppress boiling temperatures below 52−58°C.

* * *

### 3.2 HMF Minimization Strategy

Hydroxymethylfurfural (HMF,_C_ 6_H_ 6_O_ 3) is a toxic furanic degradation product formed by acid-catalyzed dehydration of hexoses:

D-Glucose\[⟶−3_H_ 2 _O_\]Δ,_H_ +HMF

In commercial liquid glucose and sorbitol specifications, HMF content is strictly capped at **<5.0 ppm** (pharmaceutical sorbitol requires <1.0 ppm).

To minimize HMF and preserve ICUMSA color (<15 IU):

1. **Low Hold-up Volume:** Sump residence times in evaporator vapour-liquid separators must be minimized using tangential low-volume cone bottoms with continuous level control.
2. **Vacuum Profile Gradient:** Maintain high vacuum (<100 mbar) in high-Brix effects where sugar activity is highest.
3. **De-aeration:** Eliminate dissolved oxygen from the incoming feed to prevent oxidative browning pathways.

* * *

### 3.3 HTST Enzyme Inactivation Integration

Before entering the falling film evaporator, raw saccharified hydrolysate contains residual active glucoamylase, α-amylase, or pullulanase enzymes. If uninhibited, these enzymes continue hydrolyzing higher oligosaccharides inside the evaporator, destabilizing the target Dextrose Equivalent (DE) and dry solids balance.

```
Raw Saccharate (32°Brix, 60°C) ──► Plate Heat Exchanger (Pre-heat to 85°C)
                                         │
                                         ▼
                               Direct Steam Injection / Shell-and-Tube (105°C)
                                         │
                                         ▼
                               Holding Tube (105°C for 120–180 seconds)
                                         │
                                         ▼
                               Flash Evaporator / Heat Recovery (Flash to 75°C)
                                         │
                                         ▼
                               To Falling Film Evaporator Feed Effect
```

An integrated continuous High-Temperature Short-Time (HTST) enzyme inactivation module is configured upstream of the first effect:

- **Thermal Exposure:** 105°C to 108°C for **120 to 180 seconds** in a plug-flow holding tube.
- **Denaturation Kinetics:** Achieves >99.99% irreversible enzyme protein denaturation.
- **Energy Integration:** The flash vapor released from the HTST flash vessel (0.4−0.6 bar(g)) is utilized as heating steam for Effect 2 or Effect 3 of the main falling film evaporator, recovering up to 92% of the thermal energy required for enzyme inactivation.

* * *

Pulse jet bag filter for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Continuous%20Evaporators%20for%20Liquid%20Glucose%20%26%20Sorbitol%20Process) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Continuous%20Evaporators%20for%20Liquid%20Glucose%20%26%20Sorbitol%20Processing.)

## 4\. Sorbitol Evaporation vs. Liquid Glucose Evaporation

While both fluids are starch derivatives, their thermodynamic and chemical properties necessitate distinct evaporator design choices:

```
                  ┌─────────────────────────────────────────┐
                  │ Hydrolysate / Polyol Feed Characteristics│
                  └────────────────────┬────────────────────┘
                                       │
            ┌──────────────────────────┴──────────────────────────┐
            ▼                                                     ▼
┌───────────────────────┐                             ┌───────────────────────┐
│     LIQUID GLUCOSE    │                             │        SORBITOL       │
├───────────────────────┤                             ├───────────────────────┤
│ • Reducing Sugar      │                             │ • Non-Reducing Polyol │
│ • High Maillard Risk  │                             │ • High Thermal Stability│
│ • Max Temp: 55-60°C   │                             │ • Max Temp: 70-75°C   │
│ • Final Viscosity:    │                             │ • Final Viscosity:    │
│   140-180 cP (82°Brix)│                             │   180-220 cP (70% DS) │
│ • Target: Color Control│                            │ • Target: Crystallizer│
│   & Fixed DE Profile  │                             │   Feed & Zero Polyols │
└───────────────────────┘                             └───────────────────────┘
```

| Parameter / Feature | Liquid Glucose Evaporation | Sorbitol Evaporation (70% DS) | Engineering Rationale |
| --- | --- | --- | --- |
| **Chemical Structure** | Aldohexose / Oligosaccharides (_C_ 6_H_ 12_O_ 6) | Hexitol Polyol (_C_ 6_H_ 14_O_ 6) | Sorbitol lacks reducing aldehyde group; immune to Maillard reactions. |
| **Thermal Sensitivity** | Extreme (_T_ _m_ _a_ _x_≤58−62°C at finish) | Moderate (_T_ _m_ _a_ _x_≤72−75°C allowable) | Higher thermal stability allows elevated boiling temps in Sorbitol finisher. |
| **Boiling Point Elevation (BPE)** | 4.5−6.2°C at 82°Brix | 3.5−5.2°C at 70% DS | Higher molar concentration of hexitol increases osmotic pressure. |
| **Viscosity at Discharge** | 140−180 cP at 60°C (82°Brix) | 180−240 cP at 45°C (70% DS) | Sorbitol requires positive displacement or low-NPSH centrifugal extraction pumps. |
| **Crystallization Risk** | Low (syrup remains amorphous) | High if concentration >72% DS or _T_ <30°C | Sorbitol solidifies readily; trace hot water tracing on lines is required. |
| **Preferred Evaporator Type** | Multi-Pass Falling Film + MVR | Falling Film + Agitated Thin Film ( [ATFE](https://semcogroups.com/process/equipment/atfe)) Finisher | ATFE handles high-viscosity sorbitol finishing to 70−75% DS without fouling. |
| **Metallurgy** | SS316L (Electropolished) | SS316L / Duplex 2205 / Hastelloy C-276 | Hastelloy or Titanium used if nickel catalyst traces present in unrefined feed. |

* * *

## 5\. Sanitary Mechanical & Equipment Design Parameters

Continuous glucose and sorbitol evaporators must comply with **EHEDG (European Hygienic Engineering & Design Group)** and **3-A Sanitary Standards (Class 11-09 for Evaporators)** to prevent microbial contamination ( _Bacillus stearothermophilus_, thermophilic spore-formers) and bio-film accumulation.

```
       Sanitary Top Distribution Header & Ferrule Configuration
       ────────────────────────────────────────────────────────
                   ┌──────────────────────────┐
                   │  Sanitary Feed Inlet     │
                   └────────────┬─────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        │        Perforated Distribution Plate          │
        └───────┬───────────────────────────────┬───────┘
                │                               │
       ┌────────▼────────┐             ┌────────▼────────┐
       │ Tangential Slot │             │ Tangential Slot │
       │ Ferrule Insert  │             │ Ferrule Insert  │
       └────────┬────────┘             └────────┬────────┘
  ======║=======│===============================│=======║====== Top Tubesheet
        │  ┌────┴────┐                          │  ┌────┴────┐  (Crevice-Free
        │  │Falling  │                          │  │Falling  │   Orbital Weld)
        │  │Thin Film│                          │  │Thin Film│
        ▼  └─────────┘                          ▼  └─────────┘
      SS316L Tube                              SS316L Tube
      (Ra ≤ 0.4 µm)                            (Ra ≤ 0.4 µm)
```

### 5.1 Metallurgy & Surface Engineering

- **Process Contact Surfaces:** Stainless Steel **AISI 316L (1.4404)** or **Duplex 2205 (1.4462)** for high-chloride starch hydrolysates.
- **Surface Roughness:** All internal wetted surfaces polished to **_R_ _a_ ≤0.4μm (16μin)** followed by mechanical polishing and **electro-polishing**. Electro-passivation eliminates microscopic crevices where sugar caramelization seeds.
- **Non-Wetted / External Surfaces:** SS304 polished to _R_ _a_ ≤0.8μm with fully sealed, continuously welded thermal insulation cladding.

* * *

### 5.2 Tube-to-Tubesheet Sanitary Joints

Standard expanded tube joints leave annular microscopic gaps between the outer tube wall and tubesheet hole, creating stagnant zones prone to sugar charring and bacterial harborage.

> \[!IMPORTANT\]
> Sanitary evaporator construction mandates **Full-Penetration Orbital Strength Welding** of tubes to the front face of the tubesheet, followed by internal hydraulic expansion to eliminate the root gap, followed by micro-grinding and electropolishing of the weld seam.

```
CONVENTIONAL EXPANDED JOINT (REJECTED)        SANITARY ORBITAL WELDED JOINT (REQUIRED)
   Tubesheet                                      Tubesheet
   ┌─────────┐                                    ┌─────────┐
   │         │                                    │  Weld   │◄── Smooth Flush Weld
   │  Gap ──►│◄── Stagnant Sugar Zone             │  ┌───┐  │    (Ra ≤ 0.4 µm)
   │         │    (Bacterial Growth)              │  │   │  │
===╧═════════╧===                              ===╧══╧═══╧===
      Tube                                           Tube
```

* * *

### 5.3 Distribution Ferrules & Liquid Film Uniformity

Uniform distribution of hydrolysate across thousands of vertical tubes is critical. Dry-out of a single tube leads to charring, localized tube plugging, and loss of capacity.

- **Distribution Geometry:** Each tube top is fitted with a removable SS316L **tangential-slot distribution ferrule** or internal weir ferrule.
- **Hydrodynamic Action:** Liquid pools on the upper tubesheet to a regulated height (15−25 mm), entering the ferrule via precision tangential slots. This imparts a centrifugal swirling motion, forcing the fluid into a 360° continuous film against the inner tube wall immediately upon entry.

* * *

### 5.4 Clean-In-Place (CIP) & Washability Integration

Evaporators must be completely self-draining and cleanable without manual disassembly.

- **Sloped Piping & Zero Dead-Legs:** All horizontal liquid lines sloped at >1:100 (1%) toward drain points. Branch valves observe the **3D rule** (branch length _L_ ≤3× pipe diameter _D_).
- **Automated Multi-Stage [CIP](https://semcogroups.com/process/equipment/cip-system) Cycle:**

1. **Pre-Rinse:** Water recovery rinse at 50°C for 10 minutes (drained).
2. **Caustic Wash:** 1.5−2.5 wt% Sodium Hydroxide (NaOH) \+ chelating agents at 80−85°C for 45 minutes to dissolve caramelized sugar films and proteins.
3. **Intermediate Rinse:** DI water rinse at 60°C for 10 minutes.
4. **Acid Wash:** 0.8−1.2 wt% Nitric/Phosphoric acid mixture at 65−70°C for 20 minutes to dissolve mineral scale (CaSO4, oxalate).
5. **Final Sanitary Rinse:** Demineralized water flush until conductivity drops <5μS/cm.

- **CIP Spray Devices:** Retractable or static 360° sanitary spray balls (316L, slotted) installed in vapor separators, top distribution hoods, and lower sumps.

* * *

## 6\. Selection Matrix & Technology Comparison

Selecting the optimal evaporator configuration for glucose and sorbitol processing involves evaluating energy consumption, capital investment, product quality, and operating limits.

| Feature / Technology | Multi-Effect FFE with TVR | MVR Falling Film Evaporator | [Agitated Thin Film Evaporator](https://semcogroups.com/process/equipment/atfe) (ATFE) | [Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (FCE) |
| --- | --- | --- | --- | --- |
| **Primary Duty** | Bulk concentration (30→70°Brix) | Bulk low-energy concentration (30→75°Brix) | High-viscosity finishing (75→85°Brix or 70% Sorbitol) | High-scaling or crystallizing applications |
| **Specific Steam Consumption** | 0.20−0.28 kg steam / kg evap (4–5 Effects) | 0.02−0.04 kg steam / kg evap (Start-up only) | 1.1−1.2 kg steam / kg evap (Single effect) | 0.25−0.35 kg steam / kg evap |
| **Specific Power Consumption** | 8−12 kWh / ton evap | 22−35 kWh / ton evap (Mechanical Compressor) | 15−25 kWh / ton evap (Rotor drive) | 18−30 kWh / ton evap (High-flow recirculation) |
| **Thermal Driving Force (Δ _T_)** | 8°C−14°C | 4°C−7°C | 15°C−35°C | 10°C−18°C |
| **Residence Time** | 15−30 seconds / pass | 12−25 seconds / pass | **2−8 seconds** | 120−300 seconds (Large sump volume) |
| **Viscosity Limit** | Up to 120 cP | Up to 100 cP | **Up to 20,000 cP** | Up to 400 cP |
| **ICUMSA Color Delta (ΔColor)** | +3−+8 IU | **+1−+4 IU** | +2−+6 IU | +20−+45 IU (High thermal degradation) |
| **Sanitary Cleanability** | Excellent (Full CIP) | Excellent (Full CIP) | Good (Requires rotor seal maintenance) | Fair (Large piping volumes) |
| **CAPEX Rating** | Moderate | High | Moderate-High | Moderate |
| **OPEX Rating** | Moderate | **Lowest** | High | High |

* * *

## 7\. Real-World Case Example & Performance Data

### 7.1 Plant Specification: 500 TPD Maize Starch Hydrolysate Concentration

A commercial starch derivative facility retrofitted its glucose syrup concentration train to upgrade energy efficiency and control product color development.

#### Operating Parameters & Feed Specifications:

- **Raw Feed:** Enzymatic Saccharification Hydrolysate (42 DE)
- **Feed Rate (_F_):** 45,000 kg/h at 32°Brix (60°C)
- **Target Product (_P_):** Commercial Liquid Glucose Syrup at 83°Brix
- **Evaporation Capacity (_V_ _t_ _o_ _t_ _a_ _l_):** 27,650 kg/h water removal
- **Configured Technology:** 3-Pass MVR Falling Film Evaporator + Single-Effect TVR Finisher.

```
                           500 TPD MVR-FFE PROCESS FLOW SCHEMATIC
                           ─────────────────────────────────────
Raw Feed (32°Brix) ──► Plate Preheater ──► MVR Evaporator Vessel (Pass 1 & 2) ──► TVR Finisher (Pass 3) ──► Product (83°Brix)
                             ▲                      │                                    ▲
                             │                      ▼                                    │
                       Condensate Heat        MVR Centrifugal                       High-Pressure
                         Exchanger             Vapor Compressor                      Motive Steam
```

* * *

### 7.2 Mass Balance & Thermal Energy Data

```
               [Feed: 45,000 kg/h @ 32°Brix]
                             │
                             ▼
 ┌───────────────────────────────────────────────────────┐
 │   MVR Falling Film Evaporator (Pass 1 & Pass 2)      │ ◄── MVR Compressor Power: 710 kW
 │   Evaporation Duty: 24,150 kg/h Water                 │
 └───────────────────────────┬───────────────────────────┘
                             │
               [Inter-stage: 20,850 kg/h @ 69.1°Brix]
                             │
                             ▼
 ┌───────────────────────────────────────────────────────┐
 │   Sanitary TVR Falling Film Finisher (Pass 3)        │ ◄── Steam (Motive @ 6 bar): 1,220 kg/h
 │   Evaporation Duty: 3,500 kg/h Water                  │
 └───────────────────────────┬───────────────────────────┘
                             │
                             ▼
               [Product: 17,350 kg/h @ 83.0°Brix]
```

* * *

### 7.3 Performance Data & Product Quality Results

Comparative performance metrics were logged over 60 days of continuous operation following system commissioning:

| Performance Metric | Previous 4-Effect Conventional Evaporator | New SEMCO MVR-FFE + TVR Finisher | Engineering Gain / Improvement |
| --- | --- | --- | --- |
| **Live Steam Consumption** | 9,800 kg/h | 1,220 kg/h | **87.5% Steam Reduction** |
| **Specific Electrical Energy** | 11.2 kWh / ton evap | 27.8 kWh / ton evap | Net energy cost decreased by 64% |
| **Product Exit Temperature** | 68°C (Final Effect) | **51°C (MVR Finisher Vacuum)** | 17°C lower thermal exposure |
| **ICUMSA Color Increase (ΔColor)** | +18 to +24 IU | **+2.5 to +4.0 IU** | 83% reduction in color formation |
| **HMF Content in Product** | 4.8 ppm | **0.4 ppm** | Exceeds Pharma Grade specs (<1.0 ppm) |
| **Operating Uptime Between CIP** | 72 Hours (Fouling onset) | **288 Hours (12 Days)** | 300% increase in operational run-length |
| **CIP Chemical Consumption** | 1,200 L NaOH / wash | 380 L NaOH / wash | 68% reduction in effluent discharge |

* * *

## 8\. Engineering Guidelines & Best Practices

To ensure long-term mechanical reliability, high energy efficiency, and strict sanitary compliance in continuous glucose and sorbitol evaporator systems, process engineers should implement the following recommendations:

> \[!TIP\]
> **1\. Enforce Recirculation Ratios on High-Brix Effects**
>
> Always design the final finishing effect with an automated recirculation loop driven by a low-NPSH, sanitary centrifugal or lobe pump. Maintain a minimum wetting rate Γ≥0.05 kg/m·s across all tubes even during turndown conditions (<50% capacity).

> \[!IMPORTANT\]
> **2\. Maintain Vacuum Integrity & De-aeration**
>
> Air ingress into vacuum vessels increases oxygen partial pressure, promoting oxidative browning of glucose. Install liquid ring vacuum pumps with mechanical seals, integrated water seal coolers, and automated vacuum leakage testing cycles.

> \[!NOTE\]
> **3\. Optimize Tubesheet Polishing and Welding**
>
> Mandate full-penetration orbital welding for tube-to-tubesheet connections with _R_ _a_ ≤0.4μm electro-polishing. Avoid expanded tube joints in starch hydrolysate duty to eliminate stagnant annular gaps where bacterial spores germinate.

> \[!CAUTION\]
> **4\. Prevent Sorbitol Cold-Crystallization**
>
> Sorbitol concentrated to 70% DS will crystallize if product lines drop below 32°C. All product piping, extraction pumps, and sampling valves must feature sanitary hot-water tracing (set at 45−50°C) and insulation. Do not use electrical heat tracing, which creates hot spots that caramelize traces of sugar.

> \[!TIP\]
> **5\. Integrate Flash Heat Recovery with HTST**
>
> Pair the upstream enzyme inactivation flash vessel directly with the intermediate evaporator effects. Utilizing flash steam from the 105°C HTST step to heat Effect 2 reduces total plant steam demand by up to 18%.

* * *

## Conclusion

Engineering continuous evaporators for liquid glucose and sorbitol processing demands a balance between low-temperature thermodynamics, falling film fluid mechanics, kinetic color degradation control, and 3-A/EHEDG sanitary design. By applying Mechanical Vapor Recompression (MVR), optimizing tube wetting rates above critical thresholds (Γ_m_ _i_ _n_), and specifying electro-polished SS316L/Duplex 2205 materials, plant designers can achieve over **85% steam savings** while guaranteeing crystal-clear, low-ICUMSA syrups and high-purity sorbitol products.

## Frequently asked questions

Who manufactures pulse jet bag filter in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds pulse jet bag filter, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:starch processingliquid glucosesorbitolfalling film evaporatorsanitary designenzyme inactivation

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

[Pulse Jet Bag FilterView specifications and request a quote](https://semcogroups.com/process/equipment/bag-filter) [Falling Film Evaporator (FFE)View specifications and request a quote](https://semcogroups.com/process/equipment/falling-film-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison)

## Related Engineering Articles

- [Falling Film Evaporators for Dairy & Milk Powder Processing: Sanitary Design, Energy Efficiency, and Mass Balance Optimization](https://semcogroups.com/blog/evaporation-technology-for-dairy-milk-processing)
- [High-Purity Evaporation & Concentration Systems for API & Bulk Drug Pharma Processing: cGMP Design, Thermal Kinetics, and CIP Validation](https://semcogroups.com/blog/evaporators-for-api-bulk-drug-pharma-plants)
- [Mastering Agitated Thin Film Evaporators (ATFE): An Engineering Guide to High-Viscosity Thermal Separation](https://semcogroups.com/blog/atfe-engineering-guide)
- [Falling Film vs Forced Circulation Evaporator: Technical Selection Matrix](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator)

[Original page](https://semcogroups.com/blog/evaporator-systems-for-starch-glucose-industry)
