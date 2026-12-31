[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# LT Panel Design & Engineering Guide: Specifications, Busbar Sizing, and Component Selection

Updated 13 November 20266 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

An LT (low tension) panel receives power below 1,000 V, usually 415 V three-phase in India, from a transformer or DG set and distributes it safely to motors, MCCs, lighting and other loads. It houses the incomer, bus bars, outgoing breakers, protection relays and metering. Common types are power control centres (PCC), motor control centres (MCC) and APFC panels for power factor correction.

SEMCO designs and builds this

[LT Panel (Low Tension) manufacturer in Pune, India](https://semcogroups.com/process/equipment/lt-panel)

Specifications, sizes we build, and a budget quote for your duty.

[View LT Panel](https://semcogroups.com/process/equipment/lt-panel)

In this article

1. [Statutory Standards and Design Compliance](https://semcogroups.com/blog/lt-panel-engineering-guide#statutory-standards-and-design-compliance)
2. [Core Components of an LT Distribution Panel](https://semcogroups.com/blog/lt-panel-engineering-guide#core-components-of-an-lt-distribution-panel)
3. [Busbar Engineering and Thermal Sizing](https://semcogroups.com/blog/lt-panel-engineering-guide#busbar-engineering-and-thermal-sizing)
4. [Testing and Quality Assurance](https://semcogroups.com/blog/lt-panel-engineering-guide#testing-and-quality-assurance)
5. [Procurement Evaluation Checklist](https://semcogroups.com/blog/lt-panel-engineering-guide#procurement-evaluation-checklist)
6. [Conclusion](https://semcogroups.com/blog/lt-panel-engineering-guide#conclusion)
7. [Frequently asked questions](https://semcogroups.com/blog/lt-panel-engineering-guide#faq)

> **Engineered for Reliability:** In any modern industrial facility, the Low Tension (LT) Panel serves as the critical node for power distribution, bridging the gap between step-down transformers and end-user electrical loads. Precise engineering of these panels prevents catastrophic thermal failures and ensures uninterrupted operations.

Low Tension (LT) panels, operating at voltages up to 1000V AC (typically 415V/433V in three-phase systems), are the workhorses of electrical distribution. Unlike High Tension (HT) switchgears that handle distribution before the transformer, [LT panels](https://semcogroups.com/process/equipment/lt-panel) distribute power to Motor Control Centers (MCCs), lighting distribution boards, and auxiliary equipment.

This guide provides a rigorous engineering perspective on LT Panel design, covering high-volume queries from technical professionals regarding specifications, busbar sizing, component selection, and IEC compliance.

* * *

## 1\. Statutory Standards and Design Compliance

A well-engineered LT Panel must adhere to stringent international and regional standards to guarantee safety, modularity, and thermal stability.

| Parameter | Standard / Specification | Description |
| --- | --- | --- |
| **Global Standard** | **IEC 61439-1 & 2** | Low-voltage switchgear and controlgear assemblies. Replaces the older IEC 60439 series. |
| **Enclosure Protection** | **IEC 60529 (IP Rating)** | Typically **IP42** for indoor applications and **IP55 / IP65** for outdoor applications. |
| **Impact Resistance** | **IK Rating (IEC 62262)** | Often specified as IK08 or IK10 for robust industrial environments. |
| **Clearance & Creepage** | **IEC 60664** | Insulation coordination for equipment within low-voltage systems. |

> \[!IMPORTANT\]
> **Form of Separation:** According to IEC 61439, [LT panels](https://semcogroups.com/process/equipment/lt-panel) must be designed with proper internal compartmentalization. Form 3b or Form 4b configurations are highly recommended for critical process plants to ensure that busbars, functional units, and terminals are physically isolated, allowing for safe maintenance while the panel is live.

* * *

## 2\. Core Components of an LT Distribution Panel

The architecture of an LT panel can be divided into four primary structural and functional categories: Enclosure, Busbar System, Switchgear, and Metering/Protection.

### 2.1 Enclosure and Fabrication

The physical housing must withstand short-circuit forces, environmental degradation, and thermal stress.

- **Material:** Cold Rolled Close Annealed (CRCA) sheet steel is standard. Thickness typically ranges from 1.6 mm to 2.0 mm for non-load-bearing covers and 2.5 mm to 3.0 mm for load-bearing pillars and base frames.
- **Surface Treatment:** 7-tank chemical pre-treatment followed by powder coating (commonly RAL 7032 or RAL 7035) with a minimum DFT (Dry Film Thickness) of 60-80 microns.

### 2.2 Switchgear & Protection Devices

Selecting the correct incomer and outgoer switchgear is critical for load management and fault clearance.

- **Air Circuit Breakers (ACBs):** Used primarily as main incomers for high current ratings (typically 800A to 6300A). ACBs offer robust arc quenching capabilities and sophisticated microprocessor-based trip units (LSIG protection: Long-time, Short-time, Instantaneous, Ground fault).
- **Molded Case Circuit Breakers (MCCBs):** Employed for feeder outgoers handling 16A to 1250A. Modern MCCBs feature adjustable thermal-magnetic or electronic releases and high breaking capacities (e.g., 36kA, 50kA).
- **Miniature Circuit Breakers (MCBs) & Fuses:** Used for auxiliary circuits, control wiring, and low-load distribution (up to 63A or 125A).

### 2.3 Metering, Control, and Relays

Modern LT panels act as smart nodes in a SCADA system.

- **Multifunction Meters (MFM):** Provide real-time data on V, I, kW, kVA, kVAr, Power Factor (PF), and Total Harmonic Distortion (THD). Must communicate via RS-485 Modbus or Ethernet.
- **Protection Relays:** For complex panels, dedicated relays for Over Current (51), Earth Fault (51G), Under/Over Voltage (27/59), and Reverse Power (32) are integrated with the breaker's trip coils.
- **Current Transformers (CTs):** Cast resin CTs with accuracy classes of 0.5s or 0.2s for metering, and 5P10 or 5P20 for protection.

* * *

LT panel for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20LT%20Panel%20Design%20%26%20Engineering%20Guide%3A%20Specifications%2C%20Busbar%20) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20LT%20Panel%20Design%20%26%20Engineering%20Guide%3A%20Specifications%2C%20Busbar%20Sizing%2C%20and%20Componen.)

## 3\. Busbar Engineering and Thermal Sizing

The busbar system is the central spine of the LT panel. Improper sizing leads to localized overheating, insulation failure, and potential catastrophic arcing.

### Material Selection: Copper (Cu) vs. Aluminum (Al)

While Electrolytic Grade Copper (E99.9%) offers superior conductivity and lower volumetric space requirements, Aluminum (Grade E91E) is predominantly used for cost efficiency.

- **Current Density:** As a general rule of thumb, Aluminum busbars are sized at ~0.8 A/sq.mm to 1.0 A/sq.mm, whereas Copper is sized at ~1.2 A/sq.mm to 1.6 A/sq.mm depending on the ventilation and ambient temperature (typically calculated at 40°C or 50°C).

### Busbar Sizing Calculation (Example)

To size an Aluminum busbar for a 2000A Main LT Panel operating at 50°C ambient:

1. **Continuous Current Rating (I):** 2000A
2. **Derating Factors:**

   - Temperature Derating (_K_ 1): ~0.85 (for 50°C)
   - Enclosure Derating (_K_ 2): ~0.85 (for poorly ventilated enclosures)
   - Overall Derating Factor = 0.85 × 0.85 = 0.72

3. **Effective Current Density (Al):** 1.0 A/sq.mm × 0.72 = 0.72 A/sq.mm
4. **Required Cross-Sectional Area:** 2000A/0.72 A/sq.mm≈2777 sq.mm

A standard configuration might use **two runs of 150 mm x 10 mm Aluminum flat bars per phase** (Total Area = 3000 sq.mm), which safely exceeds the calculated requirement.

### Short Circuit Withstand Capacity

The busbar and its SMC/FRP supports must mechanically withstand electro-dynamic forces during a short circuit.
_I_ _s_ _c_=_I_ _r_ _a_ _t_ _e_ _d_% _Z_
Where % _Z_ is the transformer impedance. For a standard 2000 kVA transformer with 6% impedance, the short circuit current on the LT side is roughly 45 kA. The panel must be rated for at least **50kA for 1 second**.

* * *

## 4\. Testing and Quality Assurance

Before dispatch, every LT panel must undergo rigorous testing as per IEC 61439 protocols.

> \[!TIP\]
> **Type Tests vs. Routine Tests** _Type Tests_ are performed on standard design prototypes to validate design parameters (e.g., temperature rise limits, short-circuit withstand, IP degree).
> _Routine Tests_ are performed on every assembled panel before shipping.

**Critical Routine Tests Include:**

1. **Megger (Insulation Resistance) Test:** Conducted at 500V or 1000V DC. Resistance should typically be > 100 MΩ.
2. **High Voltage (Dielectric) Test:** 2.5 kV AC applied for 1 minute between phases, and phase-to-earth to check insulation integrity.
3. **Milli-volt Drop Test:** To ensure busbar joints are perfectly bolted and offer minimal contact resistance.
4. **Functional Testing:** Checking control logic, relay tripping, interlocking schemes, and metering parameters using secondary injection kits.

* * *

## 5\. Procurement Evaluation Checklist

When evaluating LT panel manufacturers, technical and procurement teams must ensure all engineering specifications align with site requirements. Use this checklist to validate vendor proposals:

- Is the enclosure CRCA steel with a minimum thickness of 2mm for load-bearing sections?
- Does the panel adhere to IEC 61439-1&2 with a minimum of Form 3b compartmentalization?
- Are the busbars sized with appropriate temperature and enclosure derating factors?
- Are the busbar joints sleeved with color-coded heat shrinkable PVC?
- Is the short-circuit withstand rating certified by a recognized lab (e.g., CPRI/ASTA)?
- Do the incomer ACBs have advanced microprocessor releases with communication capabilities?
- Are terminal blocks adequately sized with 20% spare capacity for future expansion?

## Conclusion

The engineering of an LT Panel goes far beyond assembling circuit breakers in a steel box. It requires a meticulous understanding of thermal dynamics, fault-level calculations, and strict adherence to IEC standards. By specifying the correct enclosure forms, accurately sizing busbars, and selecting intelligent switchgear components, facility engineers can guarantee a resilient, safe, and highly efficient power distribution network.

* * *

_For detailed single-line diagrams (SLD) and custom busbar sizing tools, contact the SEMCO Process Engineering Team._

## Frequently asked questions

What is an LT panel?

An electrical switchboard that takes low-voltage power, typically 415 V, and distributes it to loads through circuit breakers with protection and metering. It sits between the transformer or DG set and the plant's motors and equipment.

What is the difference between an LT panel and an HT panel?

HT panels handle high-voltage supply, usually 11 kV or above, ahead of the transformer. LT panels handle the low-voltage side after the transformer and feed the plant loads.

What information is needed to design an LT panel?

Incoming supply and transformer rating, fault level, list of outgoing feeders with ratings, motor starters required, metering and protection needs, IP rating for the location, and any automation or remote monitoring.

What is an APFC panel?

An automatic power factor correction panel switches capacitor banks in and out to keep the power factor near unity, which avoids utility penalties and reduces losses.

Who manufactures LT panel (Low tension) in India?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, designs and builds LT panel (Low tension), with process design at its Ravet office and fabrication in its own factories at Talawade and Indapur (Pune district) and MIDC Chincholi, Solapur. SEMCO supplies standalone equipment and complete turnkey plants across India and for export, including erection and commissioning. Call or WhatsApp +91 96840 11611.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:LT PanelPower DistributionSwitchgearElectrical EngineeringIEC 61439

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

[LT Panel (Low Tension)View specifications and request a quote](https://semcogroups.com/process/equipment/lt-panel)

## Related Engineering Articles

- [MCC Panel Design: Load List, Busbar, Fault Level and Starters](https://semcogroups.com/blog/mcc-panel-engineering-guide)
- [HT Panel Engineering Guide: Design, Specifications, and Maintenance](https://semcogroups.com/blog/ht-panel-engineering-guide)
- [The Definitive Engineering Guide to AC/DC Drive Panels](https://semcogroups.com/blog/ac-dc-drive-panel-engineering-guide)
- [PLC Panel Specification for Process Plants: I/O, Power and Cooling](https://semcogroups.com/blog/plc-panel-engineering-guide)

[Original page](https://semcogroups.com/blog/lt-panel-engineering-guide)
