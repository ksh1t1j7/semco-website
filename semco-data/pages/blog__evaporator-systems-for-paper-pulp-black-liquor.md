[Back to all articles](https://semcogroups.com/blog)

Process Engineering

# Black Liquor Evaporator Systems in Pulp & Paper Mills: Process Engineering, Viscosity Dynamics, and Scaling Control

Updated 13 November 202619 min readSEMCO Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

Pulp mills concentrate weak black liquor from about 14–18 percent solids to 70–80 percent or more so it can be burned in the recovery boiler, recovering chemicals and energy. This is done in multi-effect evaporator trains, usually 5 to 7 effects of falling film evaporators with forced circulation or concentrator stages at high solids. Scaling, liquor viscosity and condensate segregation drive the design.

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

01. [Physical & Thermodynamic Properties of Kraft Black Liquor](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#physical-thermodynamic-properties-of-kraft-black-liquor)
02. [Evaporator Technologies: Falling Film vs. Forced Circulation](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#evaporator-technologies-falling-film-vs-forced-circulation)
03. [Scaling Dynamics, Inorganic Crystallization, and Mitigation](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#scaling-dynamics-inorganic-crystallization-and-mitigation)
04. [Multi-Effect Evaporator (MEE) Configurations & Energy Integration](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#multi-effect-evaporator-mee-configurations-energy-integratio)
05. [Governing Process Sizing & Mass Balance Equations](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#governing-process-sizing-mass-balance-equations)
06. [Condensate Segregation, NCG Venting, and Environmental Controls](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#condensate-segregation-ncg-venting-and-environmental-control)
07. [Comparative Selection Matrix: Evaporator System Configurations](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#comparative-selection-matrix-evaporator-system-configuration)
08. [Mechanical Design Parameters & Metallurgical Specifications](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#mechanical-design-parameters-metallurgical-specifications)
09. [Real-World Engineering Case Study: 1,500 ADTP/Day Kraft Mill Evaporator Train](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#real-world-engineering-case-study-1-500-adtp-day-kraft-mill-)
10. [Engineering Best Practices for Operation & Maintenance](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#engineering-best-practices-for-operation-maintenance)
11. [Conclusion & Summary Recommendations](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#conclusion-summary-recommendations)
12. [Frequently asked questions](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor#faq)

In modern Kraft pulp mills, the black liquor evaporator plant represents the thermal bridge between chemical pulping and energy recovery. During the Kraft pulping process, wood chips are digested in a white liquor solution (a mixture of sodium hydroxide, NaOH, and sodium sulfide, Na2S) under elevated temperature and pressure. This reaction dissolves the lignin binder, liberating cellulose fibers.

The resulting aqueous stream—termed **Weak Black Liquor (WBL)**—is separated from the pulp during brownstock washing. WBL typically enters the evaporator plant at **14% to 18% total dissolved solids (TDS)** and must be concentrated to **70% to 80%+ TDS** before it can be atomized and combusted inside the **Recovery Boiler (Tomlinson furnace)**.

Wood Chips+White Liquor (NaOH+Na2S)Digestion⟶Pulp+Weak Black Liquor (15% Solids)

Concentrating black liquor to high solids fulfills two mandatory process imperatives:

1. **Thermodynamic Combustion Efficiency:** High-solids liquor (≥75% TDS) minimizes the sensible heat penalty required to vaporize residual moisture in the furnace hearth, elevating hearth temperatures (>1000°C), boosting high-pressure steam generation (exceeding 3.5 t steam / t heavy liquor), and maximizing the chemical reduction efficiency of inorganic smelt (Na2SO4→Na2S).
2. **Plant Safety:** Feeding liquor below 60% TDS into a recovery boiler introduces catastrophic explosion risks. If unevaporated water makes direct contact with molten inorganic smelt (Na2S+Na2CO3) at 950°C, instantaneous physical steam explosions occur, destroying furnace walls.

Engineering an evaporator train capable of continuously evaporating 4.0 to 6.0 tons of water per ton of pulp requires detailed control over complex non-Newtonian fluid mechanics, thermal vapor recompression, inorganic salt solubility limits, and metallurgical degradation mechanisms.

* * *

## 1\. Physical & Thermodynamic Properties of Kraft Black Liquor

Black liquor is a complex organic-inorganic colloidal mixture. The organic fraction (typically 65%–70% of dry solids) comprises alkali lignin fragments, hemicellulose hydroxy acids, formic acid, acetic acid, and extractives (tall oil fatty acids and resin acids). The inorganic fraction (30%–35% of dry solids) consists of dissolved Na2CO3, Na2SO4, Na2S, NaOH, Na2S2O3, along with trace silicates, potassium, and calcium.

```
                           ┌────────────────────────────────────────┐
                           │       Kraft Black Liquor Solids        │
                           └───────────────────┬────────────────────┘
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       ▼                                               ▼
         ┌───────────────────────────┐                   ┌───────────────────────────┐
         │ Organic Fraction (65-70%) │                   │Inorganic Fraction (30-35%)│
         └─────────────┬─────────────┘                   └─────────────┬─────────────┘
                       │                                               │
     ┌─────────────────┼─────────────────┐           ┌─────────────────┼─────────────────┐
     ▼                 ▼                 ▼           ▼                 ▼                 ▼
┌─────────┐     ┌─────────────┐     ┌──────────┐┌─────────┐     ┌─────────────┐     ┌──────────┐
│ Lignin  │     │Hemicellulosic│    │ Tall Oil ││Na2CO3 / │     │ NaOH / Na2S │     │Silicates /│
│Fragments│     │Organic Acids│     │  Soaps   ││ Na2SO4  │     │ Thiosulfate │     │ Calcium  │
└─────────┘     └─────────────┘     └──────────┘└─────────┘     └─────────────┘     └──────────┘
```

### 1.1 Boiling Point Elevation (BPE)

As black liquor concentrates, its water vapor pressure drops relative to pure water at the same system pressure. This results in significant Boiling Point Elevation (BPE), defined as:

BPE=_T_ boiling, liquor−_T_ sat, water

BPE increases exponentially with dissolved solids fraction (_x_, expressed as weight percentage of dry solids). A standard empirical engineering correlation for Kraft softwood black liquor is given by:

BPE(°C)=0.085·(_x_100− _x_)+0.0021·_x_ 2+1.2×10−5·_x_ 3.5

- At 15% solids: BPE≈1.2°C−1.8°C
- At 50% solids: BPE≈7.0°C−9.5°C
- At 75% solids: BPE≈20.0°C−28.0°C

Because BPE consumes available temperature driving force (Δ_T_ eff=Δ_T_ total−∑BPE), high-solids concentration stages require high steam pressures or reduced shell-side vacuum levels to maintain heat flux.

### 1.2 Viscosity Dynamics & Thermal Depolymerization

Viscosity (μ) is the dominant fluid property dictating pump hydraulics, falling film flow stability, and inside film heat transfer coefficients (_h_ _i_). Black liquor transitions from Newtonian behavior at low solids (<45%) to strong non-Newtonian, shear-thinning (pseudoplastic) behavior at high solids (>55%).

The temperature-solids-viscosity relationship follows a modified Arrhenius-Andrade relationship:

μ( _x_, _T_)= _A_·exp(_E_ _a__R_· _T_)·(1−_x__x_ max)−η

Where:

- _E_ _a_ = Activation energy for viscous flow (≈35−55 kJ/mol)
- _T_ = Absolute temperature (K)
- _x_ max = Critical gelation solids fraction (≈82%−85%)
- η = Empirical high-solids index (≈2.5−3.2)

```
   Viscosity (cP)
     2000 ┬─────────────────────────────────────────────────────────────┐
          │                                                          /  │
     1500 ┼─────────────────────────────────────────────────────────/   │
          │                                                        /    │
     1000 ┼───────────────────────────────────────────────────────/     │
          │                                                      /      │
      500 ┼─────────────────────────────────────────────────────/       │
          │                                             .------'        │
        0 ┴────────────────────────────────────────────'────────────────┘
         10%        20%        30%        40%        50%        60%   70%  80%
                                   Solids Content (%)
```

#### High-Temperature Black Liquor Heat Treatment (HTBL)

To concentrate liquor beyond 75% TDS without causing hydraulic failure in evaporator pumps or tube plugging, mills incorporate an inline **Thermal Depolymerization / Heat Treatment (HTBL)** vessel. Holding black liquor at 175°C−190°C under 1.2−1.5 MPa pressure for 20 to 40 minutes thermal cleaves high-molecular-weight alkali lignin polymers into lower-molecular-weight fragments. This irreversible thermal reaction reduces liquor viscosity at 75% solids by **50% to 75%** (e.g., dropping viscosity from 800 cP down to 200 cP at 115°C), allowing evaporators to process up to 80%−85% TDS.

* * *

## 2\. Evaporator Technologies: Falling Film vs. Forced Circulation

The choice between **[Falling Film Evaporators](https://semcogroups.com/process/equipment/falling-film-evaporator) (FFE)** and **[Forced Circulation Evaporators](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (FCE)** is governed by solids concentration, fluid viscosity, and inorganic scaling thresholds.

```
                           ┌────────────────────────────────────────┐
                           │   Black Liquor Feed (15% to 80% TDS)   │
                           └───────────────────┬────────────────────┘
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       ▼                                               ▼
         ┌───────────────────────────┐                   ┌───────────────────────────┐
         │ 15% to 55-60% TDS Range   │                   │ 60% to 80%+ TDS Range     │
         │ Low to Medium Viscosity   │                   │ High Viscosity / Burkeite │
         └─────────────┬─────────────┘                   └─────────────┬─────────────┘
                       │                                               │
                       ▼                                               ▼
         ┌───────────────────────────┐                   ┌───────────────────────────┐
         │  Falling Film Evaporator  │                   │    Forced Circulation     │
         │      (FFE / Tubular)      │                   │    Concentrator (FCE)     │
         └───────────────────────────┘                   └───────────────────────────┘
```

### 2.1 Falling Film Evaporator (FFE) Design

Falling film evaporators dominate the weak-to-intermediate concentration effects (15% to 60% TDS). In an FFE, liquor is pumped to the top distribution head of vertical tubes (38−50 mm OD, 8−12 m length) or plate elements. A continuous, thin liquid film flows downwards by gravity inside the tubes while steam condenses on the shell side.

#### Minimum Wetting Rate (Γmin)

To prevent local dry-out, film breakdown, and severe thermal baking/charring on tube surfaces, the hydraulic flow must exceed the minimum peripheral wetting rate:

Γ=_m_liquor_N_ tubes·π·_d_ _i_≥Γmin

Where:

- Γ = Wetting rate per unit wetted perimeter (kg / (m·s))
- _m_liquor = Total liquid mass flow rate entering distributor (kg/s)
- _N_ tubes = Number of active tubes in parallel bundle
- _d_ _i_ = Tube inside diameter (m)

> \[!IMPORTANT\]
> For Kraft black liquor, Γmin ranges from **0.04 kg/(m·s) at low solids (15%) up to 0.09 kg/(m·s) at intermediate solids (55%)**. If feed supply is below Γmin, dedicated high-flow liquor recirculation pumps must cycle liquor from the bottom vapor separator back to the top distribution sump.

#### FFE Advantages

- **Zero Hydrostatic BPE:** Surface evaporation occurs at the liquid-vapor film interface, eliminating hydrostatic head pressure elevation.
- **High Heat Transfer Coefficients:** _U_ =1800−2400 W/(m2·K) at 20% solids.
- **Low Thermal Retention:** Short residence time (≈15−30 seconds) minimizes thermal degradation of organic compounds.

### 2.2 [Forced Circulation Evaporator](https://semcogroups.com/process/equipment/forced-circulation-evaporator) (FCE) / Concentrator Design

When black liquor concentrations exceed 60%−65% TDS, soluble inorganic salts (Na2SO4 and Na2CO3) exceed their saturation limit and crystallize. If boiling occurs inside an FFE tube under these conditions, salt crystals deposit directly on the tube wall, resulting in immediate scaling.

Forced Circulation Concentrators mitigate this by decoupling the heating zone from the flash evaporation zone:

```
                            Vapor to Next Effect / Condenser
                                        ▲
                                        │
                               ┌────────┴────────┐
                               │  Vapor-Liquid   │
                               │    Separator    │◄────── Flash Line
                               └────────┬────────┘
                                        │
                                        │ Liquid Product / Recirculation
                                        ▼
    ┌─────────────────┐       ┌──────────────────┐
    │ Tubular Heat    ├───────► High-Capacity    │
    │ Exchanger (Shell│       │ Axial Flow Pump  │
    │ & Tube)         │       └────────┬─────────┘
    └────────▲────────┘                │
             │                         │ High Velocity Recirculation
             └─────────────────────────┘
```

1. **Boiling Suppression:** A high-capacity axial flow pump circulates liquor through a shell-and-tube exchanger at high tube velocities (1.8−2.6 m/s). The heat exchanger is located beneath a static liquid column or features a throttling valve at the outlet to maintain static pressure above liquor vapor pressure.
2. **Flash Evaporation:** Superheated liquor enters an external vapor separator vessel, where it flashes into steam under reduced pressure. Salt crystallization occurs in the bulk fluid volume within the separator, rather than on heat transfer surfaces.

#### FCE Characteristics

- **Viscosity Tolerance:** Handles viscous fluids (μ>500 cP) and high solid slurries.
- **Lower Heat Transfer Coefficient:** _U_ =600−1100 W/(m2·K) due to thick boundary layer resistance.
- **High Parasitic Power:** Requires substantial electric motor power (150−350 kW) to drive high-flow axial pumps against hydraulic friction loss.

* * *

## 3\. Scaling Dynamics, Inorganic Crystallization, and Mitigation

Scaling in black liquor evaporators falls into three distinct physical-chemical categories:

```
                                  ┌────────────────────────┐
                                  │ Evaporator Scaling     │
                                  └───────────┬────────────┘
                                              │
         ┌────────────────────────────────────┼────────────────────────────────────┐
         ▼                                    ▼                                    ▼
┌────────────────────────┐           ┌────────────────────────┐           ┌────────────────────────┐
│ Soluble Salt Scale     │           │ Insoluble Scale        │           │ Organic Soap Fouling   │
│ (Burkeite / Carbonate) │           │ (CaCO3 / Silicates)    │           │ (Tall Oil Salts)       │
└────────────────────────┘           └────────────────────────┘           └────────────────────────┘
```

### 3.1 Soluble Salt Scaling: Burkeite (2Na2SO4·Na2CO3)

The most prevalent high-solids scaling mechanism is the co-crystallization of sodium sulfate and sodium carbonate, forming the double salt **Burkeite**:

2Na2SO4(aq)+Na2CO3(aq)⇌2Na2SO4·Na2CO3(s)

Burkeite exhibits an **inverted solubility profile**: its solubility decreases as temperature increases. Consequently, the hottest boundary layer—the inner tube wall surface—reaches saturation first, promoting scale nucleation on heat exchanger walls.

#### Critical Solids Saturation Threshold (_x_ crit)

Depending on the ratio of inorganic ash to organic matter, liquor reaches Burkeite saturation between **48% and 54% TDS**. Operating an FFE above _x_ crit leads to rapid scaling, requiring scheduled condensate boil-outs every 24 to 72 hours.

#### Mitigation Tactics

- **Crystal Seeding:** Recirculating slurry crystals back into the crystallizer section to provide preferential surface area for precipitation, keeping crystals in suspension.
- **Dual-Body Switching Concentrators:** Configuring two high-solids concentrator bodies in parallel. Concentrator A operates on high-solids liquor (75%) for 24 hours while Concentrator B undergoes thermal washing with intermediate liquor (45%), then automatically reversing duties.

### 3.2 Insoluble Inorganic Scaling

- **Calcium Carbonate (CaCO3):** Calcium originates from wood chips and lime kilns. At temperatures >100°C, residual soluble calcium reacts with carbonate ions. Because CaCO3 solubility decreases with increasing temperature, hard calcite scale precipitates in intermediate effects. Mitigation requires controlled addition of anti-scalants or periodic acid washing (using sulfamic or diluted nitric acid).
- **Dicalcium Silicate (2CaO·SiO2) & Aluminosilicates:** Prevalent when pulping non-wood agricultural fibers (bagasse, wheat straw, bamboo) containing high silica (SiO2>1.5%). Silica scale is extremely refractory and cannot be dissolved by acid washing; it requires high-pressure hydro-blasting (>1000 bar) or chemical descaling with concentrated hydrofluoric/ammonium bifluoride compounds.

### 3.3 Soap Separation and Skimming

Black liquor contains sodium soaps of fatty acids and resin acids (tall oil). As liquor concentrates, soap solubility drops drastically.

```
                                      Tall Oil Soap Layer (Top)
                                    ┌─────────────────────────┐
                                    │ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ │
                                  ┌─┴─────────────────────────┴─┐
                                  │   Intermediate Soap         │
                                  │   Skimming Tank             │
                                  │   (25% to 32% TDS)          │
                                  └─┬─────────────────────────┬─┘
                                    │ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ │
                                    └─────────────────────────┘
                                     Clarified Liquor (Bottom)
```

> \[!CAUTION\]
> If tall oil soap remains in the liquor above **30% TDS**, it forms heavy foam, causes liquor carryover into steam condensate, destabilizes falling film wetting dynamics, and accelerates thermal fouling.

Mills incorporate an **Intermediate Soap Skimming Tank** between effects where liquor concentration reaches **25% to 32% TDS**. The tank provides 3 to 6 hours of retention time. Soap floats to the top due to density differences (ρsoap≈980 kg/m3 vs. ρliquor≈1150 kg/m3) and is continuously removed by top-mounted mechanical rake skimmers.

* * *

## 4\. Multi-Effect Evaporator ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator)) Configurations & Energy Integration

To minimize live steam consumption, evaporator plants group individual bodies into **Multiple-Effect Evaporators ( [MEE](https://semcogroups.com/process/equipment/multi-effect-evaporator))** operating at progressively lower pressures and boiling temperatures.

### 4.1 Liquor-Steam Flow Sequences

```
FORWARD FEED SEQUENCE:
Steam ──► [Effect 1] ──► Vapor ──► [Effect 2] ──► Vapor ──► [Effect 3] ──► Condenser
Liquor ──► [Effect 1] ───────────► [Effect 2] ───────────► [Effect 3] ──► Product

BACKWARD FEED SEQUENCE:
Steam ──► [Effect 1] ──► Vapor ──► [Effect 2] ──► Vapor ──► [Effect 3] ──► Condenser
Product ◄─ [Effect 1] ◄─────────── [Effect 2] ◄─────────── [Effect 3] ◄── Feed Liquor

MIXED FEED SEQUENCE (Standard Kraft Pattern):
Steam ──► [Effect 1] ──► Vapor ──► [Effect 2] ──► Vapor ──► [Effect 3] ──► Condenser
           ▲                     ▲                     │
           │ Heavy Liquor        │ Intermediate        ▼ WBL Feed
           └─────────────────────┴─────────────────────┘
```

1. **Forward Feed:** Live steam and feed liquor enter Effect 1. Liquor moves parallel to vapor flow toward the lowest pressure effect. _Disadvantage:_ Cold WBL enters the hot first effect, requiring sensible heating; product liquor leaves the cold final effect at high viscosity.
2. **Backward Feed:** Feed liquor enters the cold final effect and is pumped counter-currently toward Effect 1. _Advantage:_ Highly viscous concentrated liquor exits at the highest temperature (Effect 1), minimizing viscosity penalties. _Disadvantage:_ Requires liquor pumps between every effect to move fluid against rising pressure gradients.
3. **Mixed Feed (Industry Standard):** Combines the energy benefits of backward feed with process optimization. Cold WBL (15%) enters intermediate effects (e.g., Effect 5 & 6) for pre-heating and initial concentration, moves backward to cold effects, and finally pumps forward to high-temperature effects (Effects 2, 1, and Concentrator) for final high-solids concentration.

### 4.2 Thermal & [Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (TVR / MVR)

- **Thermal Vapor Recompression (TVR):** A high-pressure steam ejector entrains a portion of vapor produced in an intermediate effect, compressing it to higher pressure and feeding it back into the heating chest of Effect 1 or 2. TVR increases steam economy by equivalent to adding 1.0 to 1.5 evaporator effects.
- **[Mechanical Vapor Recompression](https://semcogroups.com/process/equipment/mvr-evaporator) (MVR):** A high-efficiency centrifugal fan compressor or turbo-blower compresses all overhead vapor from a single-effect pre-evaporator, raising its saturation temperature by 4°C−8°C. Compressed vapor is condensed back in the shell side of the same vessel. MVR pre-evaporators require no live thermal steam, consuming only electrical energy (12−18 kWh / ton of water evaporated).

```
                                    ┌───────────────────┐
                                    │ Centrifugal Turbo │
                                    │ Compressor (MVR)  │
                                    └─▲───────────────┬─┘
                                      │ Overhead      │ Compressed Vapor
                                      │ Vapor         │ (T_sat + 6°C)
                                ┌─────┴───────────────▼─────┐
                                │   MVR Pre-Evaporator      │
                                │   (15% -> 24% TDS)        │
                                └─────▲───────────────┬─────┘
                                      │ WBL           │ Concentrated
                                      │ Feed          ▼ Liquor
```

* * *

Forced circulation evaporator for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20Black%20Liquor%20Evaporator%20Systems%20in%20Pulp%20%26%20Paper%20Mills%3A%20Proce) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20Black%20Liquor%20Evaporator%20Systems%20in%20Pulp%20%26%20Paper%20Mills%3A%20Process%20Engineering%2C%20Visc.)

## 5\. Governing Process Sizing & Mass Balance Equations

### 5.1 System Mass & Solute Balances

For an _N_-effect evaporator system receiving feed rate _F_ at mass fraction _x_ _F_ and discharging product _P_ at mass fraction _x_ _P_:

_F_ = _P_ +∑_N__i_ =1_V_ _i_= _P_ +_V_ total

_F_·_x_ _F_= _P_·_x_ _P_

_V_ total= _F_·(1−_x_ _F__x_ _P_)

### 5.2 Heat & Energy Balance per Effect

The thermal heat balance for effect _i_ accounts for latent heat of condensation, latent heat of vaporization, and sensible heat shifts:

_Q_ _i_=_U_ _i_·_A_ _i_·Δ_T_ eff, _i_

_Q_ _i_=_V_ _i_ −1·λ_v_, _i_ −1+_L_ _i_ _n_, _i_·_C_ _p_, _i_ _n_·(_T_ _i_ _n_, _i_−_T_ _b_ _o_ _i_ _l_ _i_ _n_ _g_, _i_)

Where:

- _U_ _i_ = Overall heat transfer coefficient (W / (m2·K))
- _A_ _i_ = Heat transfer area (m2)
- Δ_T_ eff, _i_ = Net effective driving force (_T_ steam, _i_−_T_ boiling, _i_−BPE_i_−Δ_T_ hydro)
- λ_v_, _i_ −1 = Latent heat of vaporization of supply steam/vapor (J/kg)
- _C_ _p_ = Specific heat capacity of liquor (J / (kg·K))

#### Specific Heat Capacity Correlation for Black Liquor

_C_ _p_( _x_, _T_)=4.186·\[1−(0.0054−0.000006· _T_)· _x_\]\[kJ / (kg·°C)\]

### 5.3 Film Heat Transfer Coefficient Correlations

#### Inside Tube Coefficient for Forced Circulation (_h_ _i_)

Calculated via the modified Sieder-Tate equation for turbulent internal pipe flow:

_N_ _u_ _i_=_h_ _i_·_d_ _i__k_ _l_=0.027· _R_ _e_ 0.8· _P_ _r_ 1/3·(μ_b_μ_w_)0.14

Where _R_ _e_ =ρ· _v_·_d_ _i_μ_b_, _P_ _r_ =_C_ _p_·μ_b__k_ _l_, μ_b_ is dynamic viscosity at bulk liquor temperature, and μ_w_ is viscosity at wall boundary temperature.

#### Inside Film Coefficient for Falling Film (_h_ _i_)

Calculated using the Chun-Seban wavy-turbulent falling film empirical relation:

_h_ _i_=_k_ _l_·(ρ2_l_· _g_μ2_l_)1/3·0.0037· _R_ _e_ 0.4_f_· _P_ _r_ 0.65_l_

Where film Reynolds number _R_ _e_ _f_=4·Γμ_l_.

### 5.4 Steam Economy (_S_ _E_) Calculation

Steam Economy evaluates total water mass evaporated per unit mass of live steam consumed:

_S_ _E_ =∑_N__i_ =1_V_ _i__m_live steam

```
   Number of Effects vs. Steam Economy
     Steam Economy (kg water / kg steam)
      7.0 ┬───────────────────────────────────────────────────────────  7-Effect + TVR (6.2 - 6.8)
          │                                                       .---'
      6.0 ┼─────────────────────────────────────────────────.----'     7-Effect MEE (5.8 - 6.2)
          │                                            .---'
      5.0 ┼──────────────────────────────────────.----'                6-Effect MEE (4.8 - 5.3)
          │                                 .---'
      4.0 ┼───────────────────────────.----'                           5-Effect MEE (3.9 - 4.3)
          │                      .---'
      3.0 ┼────────────────.----'                                      4-Effect MEE (3.1 - 3.4)
          │           .---'
      2.0 ┴──────────'─────────────────────────────────────────────────
         1 Effect   2 Effects   3 Effects   4 Effects   5 Effects   6 Effects   7 Effects
```

* * *

## 6\. Condensate Segregation, NCG Venting, and Environmental Controls

### 6.1 Condensate Segregation

Evaporator overhead vapors contain volatile compounds stripped from black liquor: methanol (CH3OH), total reduced sulfur (TRS) gases (methyl mercaptan, dimethyl sulfide, dimethyl disulfide), and terpenes. To optimize water reuse inside the mill, condensates are segregated into three distinct quality tiers:

```
                           ┌────────────────────────────────────────┐
                           │      Evaporator Overhead Vapors        │
                           └───────────────────┬────────────────────┘
                                               │
           ┌───────────────────────────────────┼───────────────────────────────────┐
           ▼                                   ▼                                   ▼
┌───────────────────────────┐       ┌───────────────────────────┐       ┌───────────────────────────┐
│ Clean Condensate          │       │ Semi-Clean Condensate     │       │ Dirty / Foul Condensate   │
│ (Steam Chests E1 & E2)    │       │ (Intermediate Vapors)     │       │ (E6/E7 & Surface Cond.)   │
└─────────────┬─────────────┘       └─────────────┬─────────────┘       └─────────────┬─────────────┘
              │                                   │                                   │
              ▼                                   ▼                                   ▼
┌───────────────────────────┐       ┌───────────────────────────┐       ┌───────────────────────────┐
│ Boiler Feedwater Polishing│       │ Brownstock Washing &      │       │ Steam Stripping Column    │
│ Plant Feed                │       │ Causticizing Dilution     │       │ (Methanol/TRS Recovery)   │
└───────────────────────────┘       └───────────────────────────┘       └───────────────────────────┘
```

1. **Clean Condensate:** Derived from live steam condensing in Effect 1 heating chest. Free of organics. Returned directly to the boiler feedwater (BFW) deaerator.
2. **Semi-Clean Condensate:** Produced from condensing vapor in intermediate effects (Effects 2, 3, 4). Contains low methanol concentrations (<200 ppm). Used for brownstock pulp washing, mud washing, and white liquor preparation.
3. **Foul / Dirty Condensate:** Originates from the final cold effects (Effects 5, 6, 7) and surface condenser. Contains >85% of stripped methanol and TRS compounds. Routed to a **Steam Stripping Column**, where live steam strips out methanol and TRS overhead. Non-condensable stripped gases are incinerated in the lime kiln or dedicated recovery boiler NCG burner.

### 6.2 Non-Condensable Gas (NCG) Handling

Air inbleeding and dissolved gases (H2S, NH3, organosulfurs) accumulate in the shell-side vapor spaces of evaporator heat exchangers.

> \[!WARNING\]
> Unvented non-condensable gases create blanketing pockets over tube surfaces, drastically dropping the outside condensation heat transfer coefficient (_h_ _o_) by up to **70% to 90%**, while presenting severe explosion hazards.

- **Dilute NCG (DNCG):** High volume, low concentration gases venting from vacuum pumps and liquor [storage tanks](https://semcogroups.com/process/equipment/storage-tank). Maintained below lower explosive limits (LEL) by high-airflow fans and piped to power boilers for destruction.
- **Concentrated NCG (CNCG):** Low volume, high concentration toxic gases venting directly from evaporator steam chest top/bottom headers. Transported in heavy-wall stainless steel piping equipped with flame arrestors and rupture discs directly to incinerators.

* * *

## 7\. Comparative Selection Matrix: Evaporator System Configurations

| Engineering Parameter | Falling Film Tubular (FFE) | Falling Film Plate (FFP) | Forced Circulation (FCE) | Agitated Thin Film ( [ATFD](https://semcogroups.com/process/equipment/atfd)) |
| --- | --- | --- | --- | --- |
| **Max Solids Limit (% TDS)** | 55%−62% | 50%−58% | 75%−82% | 85%−95% (Solid powder) |
| **Viscosity Limit (cP)** | <150 cP | <80 cP | <1200 cP | <50,000 cP |
| **Heat Transfer Coeff. _U_ (W/m2K)** | 1800−2400 | 2200−3000 | 600−1100 | 800−1400 |
| **Hydrostatic BPE Penalty** | Zero | Zero | Moderate (1.5−3.0°C) | Zero |
| **Recirculation Power Demand** | Low (15−30 kW/effect) | Low (10−25 kW/effect) | High (150−350 kW/body) | Very High (Mechanical Rotor) |
| **Soluble Scale Resistance** | Poor above saturation | Moderate | Excellent (Bulky Crystallization) | Fair (Wiped Blades) |
| **Footprint / Height Requirement** | Tall (12−18 m structure) | Compact (6−10 m) | Medium (10−14 m) | Medium Vertical |
| **Capital Cost Index (Relative)** | 1.0 (Baseline) | 0.90 | 1.45 | 3.20 |
| **Cleaning / Boil-out Interval** | 3−7 Days | 2−4 Days | 14−45 Days | Continuous Rotor Cleaning |

* * *

## 8\. Mechanical Design Parameters & Metallurgical Specifications

### 8.1 Mechanical Codes & Standards

- **[Pressure Vessels](https://semcogroups.com/process/equipment/pressure-vessel):** ASME Boiler and [Pressure Vessel](https://semcogroups.com/process/equipment/pressure-vessel) Code, Section VIII, Division 1.
- **Heat Exchangers:** TEMA Class R (Tubular Exchanger Manufacturers Association for severe industrial process duties).
- **Liquor [Storage Tanks](https://semcogroups.com/process/equipment/storage-tank):** API 650 (Welded Tanks for Oil Storage / Industrial Liquors).
- **Tank Venting:** API 2000.

### 8.2 Metallurgical Selection Guidelines

Kraft black liquor becomes aggressively corrosive at elevated temperatures (>100°C), high solids concentrations (>50%), and elevated active alkali (NaOH+Na2S) levels. Corrosion mechanisms include caustic stress corrosion cracking (CSCC), pitting corrosion from chloride ions (Cl−), and erosion-corrosion from suspended inorganic crystals.

```
       Effect / Stage               Solids (%)     Temp (°C)        Primary Material Specification
  ┌──────────────────────────────┬──────────────┬──────────────┬──────────────────────────────────────┐
  │ Effects 5, 6, 7 (Weak)       │  15 - 25%    │   55 - 80°C  │ AISI 304L (UNS S30403) / SS316L      │
  │ Effects 3, 4 (Intermediate)  │  25 - 50%    │  80 - 110°C  │ AISI 316L (UNS S31603)               │
  │ Effects 2, 1 (High Solids)   │  50 - 68%    │ 110 - 130°C  │ Duplex 2205 (UNS S32205 / 1.4462)    │
  │ Concentrator / Super-Conc.   │  68 - 80%+   │ 130 - 150°C  │ Duplex 2205 / Super Duplex 2507      │
  │ Condensate Stripper Column   │    N/A       │ 110 - 125°C  │ Duplex 2205 / Hastelloy C-276        │
  └──────────────────────────────┴──────────────┴──────────────┴──────────────────────────────────────┘
```

#### Detailed Material Justifications

1. **AISI 304L (UNS S30403):** Suitable only for low-temperature, low-solids weak black liquor effects (_T_ <80°C, <25% TDS). Susceptible to stress corrosion cracking if liquor temperatures exceed 85°C.
2. **AISI 316L (UNS S31603):** Standard material for intermediate evaporator effects (25%−50% TDS). Addition of 2.0%−2.5% Molybdenum improves resistance to caustic pitting.
3. **Duplex Stainless Steel 2205 (UNS S32205 / EN 1.4462):** The industry benchmark for high-solids evaporators and concentrators (>50% TDS, _T_ >110°C). Austenite-ferrite dual microstructure provides exceptional yield strength (_R_ _p_ 0.2≥450 MPa), complete immunity to caustic stress corrosion cracking, and high erosion resistance against circulating Burkeite crystals.
4. **Super Duplex 2507 (UNS S32750) / Titanium Grade 2:** Applied in severe service areas, such as high-temperature liquor heaters operating at >140°C or mills utilizing bleach plant filtrate recycle resulting in elevated chloride concentrations (Cl−>3000 ppm).

* * *

## 9\. Real-World Engineering Case Study: 1,500 ADTP/Day Kraft Mill Evaporator Train

### 9.1 Plant Operating Parameters

- **Mill Production Capacity:** 1,500 Air-Dried Metric Tons of Pulp per Day (ADTP/D)
- **Weak Black Liquor Feed Rate:** 250.0 t/h at 16.0% TDS and 82°C
- **Target Heavy Black Liquor Product:** 75.0% TDS at 118°C
- **Total Water Evaporation Duty:** 196.67 t/h (54.63 kg/s)
- **Live Motive Steam Supply:** 3.50 MPa(g) (Saturated at 244.2°C) fed to TVR nozzle
- **Evaporator Configuration:** 7-Effect Falling Film MEE Train + Dual-Body High-Solids Concentrator (Effect 1A/1B) + Thermal Vapor Recompression (TVR) on Effect 2 + Intermediate Soap Skimmer + Condensate Steam Stripper.

```
                                SYSTEM MASS BALANCE SCHEMATIC

   WBL Feed: 250 t/h @ 16% TDS                                Concentrated Liquor: 53.3 t/h @ 75% TDS
   ============================► [ 7-EFFECT MEE + TVR TRAIN ] ===================================►
                                      │
                                      ▼
                           Water Evaporated: 196.67 t/h
```

### 9.2 Complete Effect-by-Effect Performance & Sizing Data

| Parameter / Effect Unit | Concentrator (1A/1B) | Effect 1 | Effect 2 (TVR) | Effect 3 | Effect 4 | Effect 5 | Effect 6 | Effect 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Evaporator Type** | FCE (Axial Pump) | FFE Tubular | FFE Tubular | FFE Tubular | FFE Tubular | FFE Tubular | FFE Tubular | FFE Tubular |
| **Liquor Concentration In (% TDS)** | 65.0% | 56.0% | 44.0% | 32.0% | 26.0% | 20.0% | 17.5% | 16.0% |
| **Liquor Concentration Out (% TDS)** | 75.0% | 65.0% | 56.0% | 44.0% | 32.0% | 26.0% | 20.0% | 17.5% |
| **Liquor Flow Out (t/h)** | 53.33 | 61.54 | 71.43 | 90.91 | 125.00 | 153.85 | 200.00 | 228.57 |
| **Evaporation Rate _V_ _i_ (t/h)** | 8.21 | 9.89 | 19.48 | 34.09 | 28.85 | 46.15 | 28.57 | 21.43 |
| **Liquor Boiling Temp (°C)** | 138.5°C | 126.0°C | 114.2°C | 101.5°C | 90.8°C | 81.0°C | 70.2°C | 58.5°C |
| **Boiling Point Elevation BPE (°C)** | 22.5°C | 11.8°C | 6.2°C | 3.5°C | 2.1°C | 1.5°C | 1.3°C | 1.1°C |
| **Heating Vapor Temp (°C)** | 148.0°C | 135.5°C | 124.0°C | 110.5°C | 98.5°C | 88.5°C | 78.0°C | 67.0°C |
| **Effective Driving Force Δ_T_ eff** | 7.0°C | 7.7°C | 8.6°C | 8.0°C | 6.6°C | 6.0°C | 6.5°C | 7.4°C |
| **Heat Duty _Q_ _i_ (MW)** | 5.15 | 6.18 | 12.11 | 21.15 | 17.90 | 28.58 | 17.75 | 13.35 |
| **Design _U_-Value (W/m2K)** | 780 | 1350 | 1750 | 1980 | 2150 | 2280 | 2350 | 2400 |
| **Required Surface Area _A_ _i_ (m2)** | 943 | 595 | 803 | 1335 | 1262 | 2089 | 1162 | 752 |
| **Shell & Tube Metallurgy** | Duplex 2205 | Duplex 2205 | Duplex 2205 | AISI 316L | AISI 316L | AISI 316L | AISI 304L | AISI 304L |

### 9.3 System Utility Summary

- **Total Evaporation Capacity:** 196.67 t/h
- **Live Motive Steam Consumption (TVR):** 30.25 t/h
- **Overall Plant Steam Economy:**

_S_ _E_ =196.67 t/h water evaporated30.25 t/h live steam=6.50 kg water / kg steam

- **Total Auxiliary Power Consumption:** 1,840 kW (Including high-flow FCE axial pumps, liquor transfer pumps, vacuum pump set, and NCG fan systems).

* * *

## 10\. Engineering Best Practices for Operation & Maintenance

### 10.1 Automated Density & Solids Control

To prevent accidental over-concentration (which leads to catastrophic line plugging) or under-concentration (which triggers recovery boiler trips), control loops must incorporate redundant online **optical refractometers** and **Coriolis mass flow/density meters** installed on the output of the final concentrator effect.

```
                           ┌─────────────────────────┐
                           │ Optical Refractometer / │
                           │ Coriolis Density Meter  │
                           └────────────┬────────────┘
                                        │ 4-20mA / HART Signal
                                        ▼
                           ┌─────────────────────────┐
                           │   DCS Master PID Controller │
                           └────────────┬────────────┘
                                        │ Control Signal
                    ┌───────────────────┴───────────────────┐
                    ▼                                       ▼
      ┌───────────────────────────┐           ┌───────────────────────────┐
      │ Steam Pressure Control    │           │ Liquor Recirculation      │
      │ Valve (TVR Supply)        │           │ Throttle Valve            │
      └───────────────────────────┘           └───────────────────────────┘
```

The master DCS cascade controller adjusts the live steam pressure control valve feeding the TVR while trimming the liquor recirculation flow to maintain target product TDS within ±0.5%.

### 10.2 Boil-Out Protocol & Thermal Washing

Even optimized systems undergo gradual scaling. Evaporators must feature automated valve manifolds for continuous condensate flushing:

- **Condensate Washing:** Every 48 hours, switch the liquor feed on the high-solids concentrator body to clean 85°C condensate for 45 minutes while keeping steam online. This rapidly dissolves soluble Burkeite scale without shutting down the evaporator train.
- **Acid Boiling:** Semi-annually, isolate individual intermediate effects and circulate a 2%−3% sulfamic acid (H3NSO3) or citric acid solution at 65°C for 4 hours to dissolve insoluble CaCO3 scale. Never use hydrochloric acid (HCl) due to extreme risk of chloride stress corrosion cracking on stainless steels.

### 10.3 Vacuum System Performance

The final effect operates under deep vacuum (12−18 kPa abs) generated by a liquid ring vacuum pump (LRVP) combined with a steam jet ejector. Vacuum leaks admit air, creating non-condensable gas blankets, destabilizing boiling temperatures, and dropping steam economy. Automated leak testing via helium mass spectrometry or continuous dissolved oxygen/air-inbleeding monitoring on exhaust lines should be conducted during quarterly maintenance shutdowns.

* * *

## Conclusion & Summary Recommendations

Designing a reliable, energy-efficient black liquor evaporator plant requires balancing mass and energy conservation against physical scale deposition limits and high-temperature corrosion.

### Key Engineering Rules of Thumb

1. **Technology Split:** Utilize **Falling Film Tubular Evaporators** for weak liquor concentration up to 55%−60% TDS to maximize _U_-values and eliminate hydrostatic BPE penalties. Transition to **Forced Circulation Concentrators** operating with boiling suppression for final concentration from 60% to 80%+ TDS.
2. **Viscosity Management:** Incorporate high-temperature liquor heat treatment (HTBL at 175−185°C) whenever target solids exceed 75% TDS to cleave lignin polymers and drop liquor viscosity by up to 75%.
3. **Wetting Rate Verification:** Ensure falling film wetting rates never drop below Γmin=0.04−0.08 kg/(m·s) across all operating turn-down cases. Implement dedicated recirculation pumps for lower effects.
4. **Metallurgical Upgrades:** Standardize on **Duplex 2205 (UNS S32205)** for all heat exchanger tubes, shells, and vapor piping in effects operating above 50% solids or 110°C to prevent caustic stress corrosion cracking and erosion failure.
5. **Steam Economy Maximization:** Combine 7 MEE effects with Thermal Vapor Recompression (TVR) or Mechanical Vapor Recompression (MVR) pre-evaporators to achieve steam economies exceeding **6.2 kg water / kg live steam**, while stripping foul condensate for plant-wide water closure.

## Frequently asked questions

Why is black liquor evaporated?

So it can be fired in the recovery boiler, which recovers cooking chemicals and generates steam. Weak black liquor is too dilute to burn and must be concentrated first.

What evaporator types are used for black liquor?

Falling film evaporators for most of the effects, often with lamella or tubular designs, and forced circulation or special concentrators for the high-solids final stages where viscosity and scaling rise.

How many effects does a black liquor evaporator have?

Typically 5 to 7 effects, giving steam economies of roughly 4 to 6 kg of water per kg of steam, more with TVR.

What causes scaling in black liquor evaporators?

Sodium carbonate and sulphate salts (burkeite) crystallising at high solids, plus calcium and silica scales. Liquor switching, controlled crystallisation and washing keep it in check.

Who manufactures forced circulation evaporator in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds forced circulation evaporator, with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:Black Liquor EvaporationKraft Pulp MillFalling Film EvaporatorForced CirculationSteam Economy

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

[Forced Circulation EvaporatorView specifications and request a quote](https://semcogroups.com/process/equipment/forced-circulation-evaporator) [Falling Film Evaporator (FFE)View specifications and request a quote](https://semcogroups.com/process/equipment/falling-film-evaporator) [Multi-Effect Evaporator (MEE)View specifications and request a quote](https://semcogroups.com/process/equipment/multi-effect-evaporator)

## Free tools for this topic

[Evaporator energy and cost comparisonSingle effect, multi-effect, TVR and MVR side by side: steam, power, annual cost and payback.](https://semcogroups.com/tools/evaporator-cost-comparison) [Saturated steam table calculatorTemperature, pressure, enthalpy, latent heat and specific volume of saturated steam, in bar(g), bar(a), kg/cm² or psi.](https://semcogroups.com/tools/steam-table)

## Related Engineering Articles

- [Falling Film vs Forced Circulation Evaporator: Technical Selection Matrix](https://semcogroups.com/blog/falling-film-vs-forced-circulation-evaporator)
- [Molasses & Grain Spent Wash Concentration Guide for Grain Distilleries: MEE Design, Fouling Control & Boiler Co-Firing](https://semcogroups.com/blog/distillery-spent-wash-evaporation-zld-guide)
- [Low-Temperature Aroma-Preserving Vacuum Evaporators for Fruit Juice Concentration: Process Engineering, Aroma Stripping Kinetics, and Hygienic Design](https://semcogroups.com/blog/evaporators-for-food-fruit-juice-concentration)
- [Falling Film Evaporators for Dairy & Milk Powder Processing: Sanitary Design, Energy Efficiency, and Mass Balance Optimization](https://semcogroups.com/blog/evaporation-technology-for-dairy-milk-processing)
- [Cleaning Strategies for Severe Scaling in Falling Film Evaporators](https://semcogroups.com/blog/cleaning-strategies-severe-scaling-falling-film-evaporators)
- [Deep Engineering Guide: Forced Circulation Evaporators](https://semcogroups.com/blog/forced-circulation-evaporator-engineering-guide)

[Original page](https://semcogroups.com/blog/evaporator-systems-for-paper-pulp-black-liquor)
