# Adam’s Laboratory

[**Open Chemical Equilibrium**](https://adambritts23-create.github.io/adambritts-site/laboratory/) · [Watch the chromium experiment](https://adambritts23-create.github.io/adambritts-site/laboratory/lessons/chromium-short-v3.mp4) · [Explore the website](https://adambritts23-create.github.io/adambritts-site/) · [Downloads](https://github.com/adambritts23-create/adambritts-site/releases)

**Adam’s Laboratory** is a browser-based chemical engineering project by **Adam Britts**. Its main application, **Adam’s Chemical Equilibrium**, lets you build an aqueous mixture, calculate what stays dissolved and what precipitates, and explore how the result changes with pH or electrode potential.

The beaker and the diagrams show the same calculation. Click a point on a solubility curve to inspect the mixture there. On a supported Pourbaix map, one click sets both pH and potential.

**Familiar with HaltaFall or SPANA?** The laboratory solves the same kind of multicomponent equilibrium problem with its own JavaScript solver. [See how the methods, results and timings compare](#how-it-compares-with-haltafall).

## Try it in a minute

1. Open [Calculation](https://adambritts23-create.github.io/adambritts-site/laboratory/) and click the beaker. Choose **Cr** and select **Cr³⁺** as the component. Click **Done**.
2. Set the total to **0.001 mol/kg H₂O**. Leave **pH** as the horizontal axis.
3. Choose **Solubility** and click along the curve from acidic to alkaline conditions. Watch the dissolved chromium total and the precipitated fraction beside the beaker.
4. Switch to **Log C** at the same pH. Look for the individual aqueous species and solids that explain the curve.

The useful distinction is between **how much chromium you added**, **how much remains dissolved across all complexes**, and **how much is free Cr³⁺**. These can differ by orders of magnitude.

<img src="nuclear-night-shift.png" alt="Adam’s Laboratory artwork showing a laboratory bench under red and green light" width="960">

## Choose a workspace

| Open | What to try |
| --- | --- |
| [Calculation](https://adambritts23-create.github.io/adambritts-site/laboratory/) | Compare dissolved totals, individual species and solids. Explore pH, component totals and supported pH–Eh maps. |
| [Solution bench](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=bench) | Inspect two solutions side by side, overlay Pourbaix diagrams or connect a cell. |
| [Redox lab · experimental](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=redox-lab) | Load the iron example to see how a finite amount of metallic iron changes a ferric solution. |
| [Wet lab](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=wet-lab) | Transfer a sample from Calculation and explore acid–base or supported redox titrations. |
| [Reaction engineering](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=reactor) | Mix feeds in a stirred tank or follow material through a pump, precipitation tank and settler in a steady-state flowsheet. |
| [Database](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=database) | Look up component forms, reactions, equilibrium constants and source references. |
| [Electrochemistry](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=electrochemistry) | Explore Karl Fischer titration and a fluoride ion-selective electrode. |
| [Educational videos](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=educational-videos) | Follow the chromium reduction and precipitation example, the silver lesson or Karl Fischer titration. |

## How it compares with HaltaFall

[HALTAFALL, described by Ingri and colleagues in 1967](https://pubmed.ncbi.nlm.nih.gov/18960228/), calculates the composition of equilibrium mixtures from known equilibrium constants and overall composition. [Ignasi Puigdomenech’s Eq-Diagr project](https://github.com/ignasi-p/eq-diagr) includes the Java HaltaFall implementation and the SPANA diagram tools.

| Question | Adam’s Chemical Equilibrium |
| --- | --- |
| What is shared? | The chemical problem. Component balances and mass action must hold together, including the constraints imposed by any stable solids. |
| What runs in the browser? | An independent JavaScript solver. It uses scaled Newton iterations in log activity space and tests which combinations of pure solids satisfy the balances and saturation conditions. |
| How are diagrams accelerated? | Neighbouring points can reuse a previous solution and its solids. A compact calculation handles suitable points. Ambiguous phase changes and difficult points return to the full solver. |
| Where does HaltaFall enter? | The development tests compare selected systems with independent Java HaltaFall results. The browser runs without Java. |

### Agreement and speed

In a **2,565-point copper pH–Eh comparison**, the predominant oxidation state and the set of solids agreed at every grid point. Other reference cases cover acid–base equilibria, complex formation, precipitation, redox and fixed activities. Agreement applies to the systems and assumptions tested.

The following development benchmark measured prepared equilibrium calculations in both scan directions. The second test deliberately switched solids at almost every step.

| Test | Points | Phase changes | Laboratory JS | Java HaltaFall | Time ratio |
| --- | ---: | ---: | ---: | ---: | ---: |
| Calcium/chloride and mixed carbonate scans | 598 | 12 | 9.01 ms | 6.28 ms | 1.43× |
| Repeated precipitation, dissolution and solid replacement | 480 | 474 | 20.73 ms | 7.35 ms | 2.82× |

HaltaFall was faster in both tests. Across these 1,078 points, the largest absolute concentration difference was below **8 × 10⁻¹² mol/kg H₂O**. This measures agreement between two calculations using the same inputs. The underlying thermodynamic data carry their own uncertainty.

<details>
<summary>Benchmark conditions</summary>

AMD Ryzen 7 7840U, Node.js 24.15.0, ideal activities at 25 °C and 1 bar. The totals sum directional medians after warm-up. Each direction began a fresh scan. Java HaltaFall used a tolerance of 10⁻¹⁰. Timings exclude input preparation, grid storage, rendering, inspection and export.

</details>

## Reading the chemistry

- **Units and assumptions.** The main calculation uses molality (mol/kg H₂O), ideal activities, unit water activity, 25 °C and a reference pressure of 1 bar. Treat concentrated solutions with particular care. Wet Lab transfer uses an adjustable water mass per litre, initially 1 kg H₂O/L.
- **Solids.** A dissolved component total counts all its aqueous forms according to stoichiometry. Check the solid amounts separately. A gap in a curve can indicate a failed calculation or an undefined quantity. A gap does not establish zero concentration.
- **Redox.** Imposing Eh fixes the electron activity. In supported closed redox examples, the reagent inventory constrains the electron balance and the calculation determines Eh. Selecting two elements alone does not guarantee a coupled redox calculation.
- **Pourbaix maps.** A region identifies a predominant species or oxidation state for the chosen system. Overlaying two independently calculated maps compares them at shared coordinates. To predict the result of mixing, the calculation must include both inventories and their reactions.
- **Visuals.** The beaker illustrates the equilibrium state. Particle motion and colour are schematic. Use the numerical results for quantities.

**A second experiment.** In [Redox lab](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=redox-lab), click **Load iron example**. It starts with 2 mmol Fe³⁺ and 1 mmol Fe(s) per kg of water at pH 1. The reaction is **2 Fe³⁺ + Fe(s) ⇌ 3 Fe²⁺**. Change the metal dose and ask whether any solid iron remains. This illustrates why a finite metal feed matters.

## Data and repository guide

The [published database snapshot](laboratory/data/thermodynamic-default.json) contains **4,444 imported reaction records** and a separate water identity. The records come from the SPANA/MEDUSA/DataBase ecosystem associated with [Ignasi Puigdomenech](https://github.com/ignasi-p/eq-diagr). Check the individual source, reaction direction, phase and log K when comparing results. Available diagrams depend on the selected components and the data available for them.

**For developers and AI assistants**

 This is the GitHub Pages publication repository. [`index.html`](index.html) serves the homepage. [`laboratory/`](laboratory/) contains the compiled browser app, database, models and lessons. The React/Vite source, solver tests and Java reference harness are maintained separately. Make scientific changes in the development project and rebuild the published app.

To preview this checkout locally, keep the directory name `adambritts-site` and run the following from its **parent directory**.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local laboratory](http://127.0.0.1:8000/adambritts-site/laboratory/). This preserves the asset paths used on GitHub Pages.

To [report a discrepancy](https://github.com/adambritts23-create/adambritts-site/issues), include component forms, totals and units, enabled solids, pH, any imposed Eh and its reference electrode, diagram axes and the exact point in question. Include the expected result and its source when possible.

<details>
<summary>Games, walkable laboratory and artwork credits</summary>

Try the [separation game](https://adambritts23-create.github.io/adambritts-site/laboratory/?area=game), [walk around the laboratory](https://adambritts23-create.github.io/adambritts-site/laboratory/?floor=upper) or open the [Godot browser preview](https://adambritts23-create.github.io/adambritts-site/walkable-lab/). Use WASD or arrow keys to walk, drag to look and press E at a workstation. The Godot preview connects the upper laboratory and apartment, uses WebGL 2 and requires a keyboard. For the [Windows preview](https://github.com/adambritts23-create/adambritts-site/releases), extract the complete ZIP and open `AdamsLaboratory.exe`.

The browser preview uses [Godot 4.7.2 (MIT)](https://godotengine.org/license/), laboratory models by [MilkAndBanana / jamesdev](https://milkandbanana.itch.io/lab-assets) (CC0), environment models by [Quaternius](https://quaternius.itch.io/modular-sci-fi-megakit) (CC0) and textures from [Poly Haven](https://polyhaven.com/license) (CC0). The architecture, apartment layout and browser integration were adapted from the desktop project.

</details>
