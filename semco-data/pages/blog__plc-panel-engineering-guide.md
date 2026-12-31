[Back to all articles](https://semcogroups.com/blog)

Engineering Guides

# PLC Panel Specification for Process Plants: I/O, Power and Cooling

Updated 27 December 20265 min readSEMCO Process Engineering TeamReviewed by [Jogender Dhayal](https://semcogroups.com/about)

In short

To specify a PLC panel, count the inputs and outputs from the P&ID, add 20% spare, write a two-page control philosophy, and state the enclosure rating and room temperature. The panel builder then sizes the 24 V supply and cooling. Test every signal at the factory before dispatch; it is far cheaper than finding wiring faults at site.

SEMCO designs and builds this

[PLC Panel manufacturer in Pune, India](https://semcogroups.com/process/equipment/plc-panel)

Specifications, sizes we build, and a budget quote for your duty.

[View PLC Panel](https://semcogroups.com/process/equipment/plc-panel)

In this article

01. [Step 1: How do you count the I/O?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-1-how-do-you-count-the-i-o)
02. [Step 2: What goes into the control philosophy?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-2-what-goes-into-the-control-philosophy)
03. [Step 3: How big should the 24 V supply be?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-3-how-big-should-the-24-v-supply-be)
04. [Step 4: Will the cabinet stay cool?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-4-will-the-cabinet-stay-cool)
05. [Step 5: Which network and which brand?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-5-which-network-and-which-brand)
06. [Step 6: How should it be wired and earthed?](https://semcogroups.com/blog/plc-panel-engineering-guide#step-6-how-should-it-be-wired-and-earthed)
07. [Which safety functions should not sit in the PLC alone?](https://semcogroups.com/blog/plc-panel-engineering-guide#which-safety-functions-should-not-sit-in-the-plc-alone)
08. [Factory acceptance test: a one-day checklist](https://semcogroups.com/blog/plc-panel-engineering-guide#factory-acceptance-test-a-one-day-checklist)
09. [Common mistakes](https://semcogroups.com/blog/plc-panel-engineering-guide#common-mistakes)
10. [Bottom line](https://semcogroups.com/blog/plc-panel-engineering-guide#bottom-line)
11. [Frequently asked questions](https://semcogroups.com/blog/plc-panel-engineering-guide#faq)

> **Quick answer.** A good PLC panel specification has five parts: an I/O list with 20% spare, a written control philosophy, the preferred brands and networks, the location (area class, IP rating, temperature), and the factory test you expect. Leave any one out and it comes back as a change order.

Most trouble with PLC panels does not come from the PLC. It comes from signals that were never counted, logic that was never written down, and cabinets that run too hot. This guide works through each one with a small evaporator plant as the example.

## Step 1: How do you count the I/O?

Take the P&ID and a marker. Every bubble becomes a signal.

| Item on the P&ID | Signals it needs |
| --- | --- |
| Level, pressure, temperature or flow transmitter | 1 analogue input (AI) |
| Control valve | 1 analogue output (AO), plus 1 AI if position is read back |
| Variable speed drive | 1 AO speed, 1 DO start, 2–3 DI, or one network link |
| Direct-on-line motor | 1 DO start, 3 DI (running, tripped, remote) |
| On/off valve | 1 DO, plus 2 DI for open and closed switches |
| Level or pressure switch | 1 digital input (DI) |

**Example.** A three-effect evaporator with 12 motors, 5 control valves and 24 transmitters comes to about 24 AI, 8 AO, 44 DI and 20 DO. That is 96 signals, or about 115 with 20% spare.

> **Wire the spares.** Spare channels are only useful if they are wired to terminals. Ask for it in the order.

## Step 2: What goes into the control philosophy?

Write it before choosing a brand. For each system, one or two pages are enough:

1. **Normal running.** Which loop controls what, and at what set point.
2. **Start-up and shutdown.** The steps in order, and the condition that allows each next step.
3. **Interlocks.** Cause, action and reset. For example: "Cooling water flow low for 10 seconds: close steam valve, alarm, manual reset."
4. **Power failure.** What each valve does when power is lost, and what restarts by itself.
5. **Alarms.** Only those that need an action, with the action written down.

Our article on [control loops for multi-effect evaporators](https://semcogroups.com/blog/automating-multi-effect-evaporators-plc-control-loops) shows what the loops look like for one plant.

## Step 3: How big should the 24 V supply be?

Add the loads and take 1.5 times the total. Typical figures for the example panel:

| Load on 24 V DC | Quantity | Current |
| --- | --- | --- |
| PLC, communication and I/O cards | 1 set | 2.0 A |
| HMI, 10 inch | 1 | 0.8 A |
| Loop-powered transmitters, 20 mA each | 24 | 0.5 A |
| Interposing relays, 25 mA each | 20 | 0.5 A |
| Solenoid valves, 6 W each | 8 | 2.0 A |
| **Total** |  | **5.8 A** |

5.8 × 1.5 = 8.7 A, so a 10 A supply fits. Put solenoids on their own fused branch, so that one shorted coil does not take the processor down.

PLC panel for your plant?

Send us your flow rate, liquid and site. A SEMCO process engineer will reply with sizing and a budget price.

[Ask an engineer](https://semcogroups.com/contact?subject=Enquiry%3A%20PLC%20Panel%20Specification%20for%20Process%20Plants%3A%20I%2FO%2C%20Power%20and%20C) [WhatsApp](https://wa.me/919684011611?text=Hello%20SEMCO%2C%20I%20have%20an%20enquiry%20about%20PLC%20Panel%20Specification%20for%20Process%20Plants%3A%20I%2FO%2C%20Power%20and%20Cooling.)

## Step 4: Will the cabinet stay cool?

Add the heat from every device. A simple first check for a closed steel cabinet is:

Δ _T_ =_P__k_ × _A_

Here _P_ is the heat inside in watts, _A_ the free cabinet surface in m², and _k_ about 5.5 W/m²·K for painted steel.

**Example.** 150 W inside a cabinet with 4 m² of free surface gives 150 ÷ (5.5 × 4) = 6.8 °C. In a 40 °C room the inside settles near 47 °C. That is too warm for long life, so choose a filtered fan if the air is clean, or an air conditioner if the room is dusty, corrosive or above 40 °C.

Never put large variable speed drives in the same closed compartment as the PLC. One 30 kW drive gives off about 900 W, six times the heat of everything above.

## Step 5: Which network and which brand?

| Need | Usual choice |
| --- | --- |
| Drives, meters, simple devices | Modbus RTU or Modbus TCP |
| Siemens-based plants | Profinet |
| Rockwell-based plants | EtherNet/IP |
| Link to plant SCADA or data systems | OPC UA |

The best brand is usually the one your maintenance team already has spares and software for. Change only for a clear reason.

## Step 6: How should it be wired and earthed?

- Keep 415 V and 230 V cables at least 150–200 mm from 4–20 mA cables, or put a metal barrier between them.
- Earth each signal screen at one end only, normally at the panel.
- Use isolators for long outdoor runs and for signals between two earthing systems.
- Fill cable ducts to no more than about half, so that new wires can be added.
- Fit surge protection on the supply, and on outdoor signals in lightning-prone areas.
- For hazardous areas, use intrinsically safe barriers, or flameproof field devices. Write the zone and gas group in the specification.

## Which safety functions should not sit in the PLC alone?

Emergency stops must be hard-wired. High-hazard trips, such as those on ethylene oxide dosing or a runaway reaction, belong in an independent safety system designed under IEC 61511. The normal PLC then controls, and the safety system protects.

## Factory acceptance test: a one-day checklist

- Drawings match the panel, and every wire is numbered
- Each analogue input checked at 4, 12 and 20 mA, with the right value on screen
- Each digital input and output switched and seen on screen
- Every interlock forced and its action confirmed
- Start-up and shutdown sequences run with simulated signals
- Power removed and restored; the plant stays in a safe state
- Alarms, trends and reports checked
- Program backup, passwords and commented source code handed over

A day at the panel builder's works usually saves a week at site.

## Common mistakes

- **Specifying a brand but no philosophy.** The panel arrives on time and the logic does not.
- **No remote access plan.** Decide who may connect, how, and who approves it.
- **Forgetting the UPS.** A one-second dip can lose a vacuum or a batch. See [safe shutdown in power cuts](https://semcogroups.com/blog/power-cuts-safe-shutdown-evaporators-reactors).

## Bottom line

Count the signals, write the philosophy, check the heat and test before dispatch. For the panel itself, see our [PLC panel](https://semcogroups.com/process/equipment/plc-panel) and [MCC panel](https://semcogroups.com/process/equipment/mcc-panel) pages. Send us your P&ID or a list of motors and instruments, and we will prepare the I/O count for you.

## Frequently asked questions

How do I count I/O for a PLC panel?

Go through the P&ID and count each transmitter as one analogue input, each control valve or drive speed as one analogue output, each switch or motor feedback as one digital input, and each motor start or on/off valve as one digital output. A simple motor usually needs three digital inputs and one output. Add 20% spare.

What size 24 V power supply does a PLC panel need?

Add the current of the PLC, cards, HMI, relays, solenoids and loop-powered transmitters, then choose a supply rated for about 1.5 times that total. Two supplies with a redundancy module are worth having where a stop would damage the batch.

What temperature can a PLC panel run at?

Many PLC parts are rated to 50–60 °C inside the cabinet, but life falls quickly as they run hotter. Aim to keep the inside below about 45 °C. In a 45 °C plant room this needs a panel air conditioner or a move to a cooled control room.

What is a control philosophy?

It is a short document that says, in plain words, what each control loop does, how the plant starts and stops, and which interlocks trip which equipment. The program is written from it, and the plant is tested against it.

Who makes PLC panels for process plants in Pune?

SEMCO (SEMCORP Process and Vacuum Systems Pvt Ltd), Pune, supplies PLC, MCC and instrument panels with its process plants and equipment, including the control logic for evaporators, reactors and distillation units.

Technically reviewed by

[Jogender Dhayal](https://semcogroups.com/about), Director, SEMCO

Chemical Engineer, IIT Kanpur; 12+ years in plant operations and consulting; former Team Lead at McKinsey

Topic Tags:PLC PanelAutomationI/O ListControl PhilosophySCADAFactory Acceptance Test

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

[PLC PanelView specifications and request a quote](https://semcogroups.com/process/equipment/plc-panel)

## Related Engineering Articles

- [MCC Panel Design: Load List, Busbar, Fault Level and Starters](https://semcogroups.com/blog/mcc-panel-engineering-guide)
- [Instruments Control Panel: Comprehensive Engineering Design and Automation Architecture](https://semcogroups.com/blog/instruments-control-panel-engineering-guide)
- [Automating Multi-Effect Evaporators: Key PLC Control Loops](https://semcogroups.com/blog/automating-multi-effect-evaporators-plc-control-loops)
- [The Definitive Engineering Guide to AC/DC Drive Panels](https://semcogroups.com/blog/ac-dc-drive-panel-engineering-guide)
- [Designing SCADA Architecture for Turnkey ZLD Plants](https://semcogroups.com/blog/designing-scada-architecture-turnkey-zld-plants)

[Original page](https://semcogroups.com/blog/plc-panel-engineering-guide)
