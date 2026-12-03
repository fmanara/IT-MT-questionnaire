// Edit titles, prompts, options, starter flags, and conditional rules here. Keep IDs stable.
window.QUESTIONNAIRE = {
  "id": "mt-supervision",
  "version": "1.0",
  "title": "MT supervision worksheet",
  "sections": [
    {
      "id": "1",
      "title": "Defining the inverse problem"
    },
    {
      "id": "2",
      "title": "Knowing what is in the dataset"
    },
    {
      "id": "3",
      "title": "Reading the MT curves and understanding the physics"
    },
    {
      "id": "4",
      "title": "Data quality, selection, and weighting"
    },
    {
      "id": "5",
      "title": "Choosing between 1D, 2D, and 3D"
    },
    {
      "id": "6",
      "title": "Parameterisation and modelling assumptions"
    },
    {
      "id": "7",
      "title": "Designing the 3D rectilinear mesh"
    },
    {
      "id": "8",
      "title": "Misfit, regularisation, and prior assumptions"
    },
    {
      "id": "9",
      "title": "Verifying the setup and planning the computation"
    },
    {
      "id": "10",
      "title": "Monitoring an inversion and diagnosing problems"
    },
    {
      "id": "11",
      "title": "Non-uniqueness, uncertainty, and geological interpretation"
    }
  ],
  "questions": [
    {
      "id": "A1.1",
      "section": "1",
      "title": "What exactly are we trying to infer?",
      "prompt": "For this project, identify the observations, unknown model parameters, forward predictions, and quantities held fixed. Distinguish the electrical-property model from the geological interpretation we hope to make from it. Write a simple mathematical statement of the observation model and explain its terms.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A1.2",
      "section": "1",
      "title": "What makes the forward and inverse problems different?",
      "prompt": "Describe what must be specified to calculate MT responses from a model. Then explain what information is missing when we try to recover a model from measured responses. Why is the inverse problem more than reversing a calculation?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A1.3",
      "section": "1",
      "title": "What do existence, uniqueness, and stability mean?",
      "prompt": "Explain each in your own words, with an inverse-problem example. Distinguish a model that fits observations exactly from one that fits within assigned uncertainties. If a program returns one model, which of these properties has it actually demonstrated?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A1.4",
      "section": "1",
      "title": "What makes this inverse problem nonlinear?",
      "prompt": "With the geometry and mesh held fixed, is the MT response linear in cell conductivity or resistivity? Explain the role of the electromagnetic fields. What does a local Jacobian describe, and what are the limits of using it to predict a large model change?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A2.1",
      "section": "2",
      "title": "What data do we actually have?",
      "prompt": "Prepare an inventory of stations, locations and elevations, period ranges, available impedance and tipper components, missing values, and uncertainty estimates. Include a station map and a station–period coverage plot. Where is coverage sparse or uneven?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A2.2",
      "section": "2",
      "title": "How many observations will enter the inversion?",
      "prompt": "Count the retained station–period pairs, complex transfer-function values, and real scalar observations. Explain how real and imaginary parts are counted. Show how missing components and exclusions affect the total. Does the count match what the inversion software reads?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A2.3",
      "section": "2",
      "title": "What does the observation count tell us—and what does it not tell us?",
      "prompt": "Compare the scalar data count with the number of adjustable parameters. Does having more observations than parameters guarantee uniqueness? Does having fewer guarantee that every geological feature is unconstrained? Explain the roles of redundancy, sensitivity, and regularisation.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A2.4",
      "section": "2",
      "title": "Are the data and model using compatible conventions?",
      "prompt": "What coordinate directions, tensor-component ordering, impedance units, Fourier convention, and vertical-axis convention are used? If data or model axes are rotated, how are the transfer functions transformed or their orientations supplied? Describe one practical check that could reveal a mismatch before inversion.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A3.1",
      "section": "3",
      "title": "What do one station’s curves show?",
      "prompt": "Choose a station and annotate its apparent-resistivity and phase curves. Describe the observations before interpreting them: trends, changes of slope, differences between components, uncertainty, and unusual points. What broad structures might explain them, and what alternative explanations remain?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A3.2",
      "section": "3",
      "title": "How are impedance, apparent resistivity, and phase related?",
      "prompt": "Write the relation between horizontal electric and magnetic fields and the impedance tensor under your stated convention. Explain how apparent resistivity and phase are obtained from an impedance component, including the distinction between using magnetic field strength H and magnetic flux density B. What would a uniform isotropic half-space predict?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A3.3",
      "section": "3",
      "title": "What does skin depth help us estimate?",
      "prompt": "State the homogeneous-conductor skin-depth expression and its assumptions. Calculate it at the shortest and longest retained periods for at least two plausible resistivities. Explain why these estimates are neither sharp penetration boundaries nor a complete measure of depth of investigation in a heterogeneous Earth.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A3.4",
      "section": "3",
      "title": "How do the curves vary across the survey?",
      "prompt": "Compare neighbouring stations, then stations farther apart. Which features are spatially coherent? Which are isolated? What patterns suggest lateral changes, and what else could produce station-to-station differences? Identify observations that a proposed interpretation must explain.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A3.5",
      "section": "3",
      "title": "What do diagonal impedance and tipper responses contribute?",
      "prompt": "What would you expect for these quantities over a simple 1D isotropic Earth in standard horizontal coordinates? How can departures help assess lateral structure? Discuss the influence of coordinate orientation, noise, and the limitations of treating any single component as a definitive dimensionality test.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A4.1",
      "section": "4",
      "title": "Which observations would you retain, flag, or exclude?",
      "prompt": "Select a few actual examples. Justify each decision using uncertainty, curve behaviour, processing information, spatial consistency, or other evidence. How will you preserve the original data and record exclusions? What would justify revisiting an exclusion?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A4.2",
      "section": "4",
      "title": "What does the uncertainty model imply for the inversion?",
      "prompt": "Explain how assigned uncertainties affect the influence of observations. What is an error floor? What can go wrong with a floor defined only as a percentage of a component whose amplitude is near zero? State and justify the actual rule you propose to use, including its units and implementation.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A4.3",
      "section": "4",
      "title": "Which components and periods should enter the first experiment?",
      "prompt": "Propose an initial selection and explain the information it retains and omits. How will you avoid letting data availability or very small uncertainties unintentionally dominate the objective? Distinguish uncertainty weighting from deliberate additional balancing between data groups.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A4.4",
      "section": "4",
      "title": "Can discrepancies have causes beyond measurement noise?",
      "prompt": "Discuss possible effects of galvanic distortion or static shift, topography, coastlines, uncertain physics, numerical error, and correlated errors where relevant. Which will be represented explicitly, approximated, or investigated separately? What assumptions remain in the adopted misfit measure?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A5.1",
      "section": "5",
      "title": "What is the cheapest useful first calculation?",
      "prompt": "Choose a station and propose a 1D forward model or inversion. What question can it answer? What observations would you compare? What should you avoid concluding if lateral structure or distortion is important?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A5.2",
      "section": "5",
      "title": "How would you judge the usefulness of a 1D result?",
      "prompt": "Suppose a layered model fits some periods or components but not others. What explanations would you consider? What residual patterns would prompt you to investigate dimensionality, data quality, or the error model? Does a good 1D fit establish that the real Earth is 1D?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A5.3",
      "section": "5",
      "title": "When would a 2D calculation be justified?",
      "prompt": "What assumptions does a 2D Earth make about variation along strike? What evidence supports a strike direction and a 2D approximation for the selected period range? How would you handle coordinate rotation and mode interpretation? Why does selecting stations along a line not by itself establish a 2D problem?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A5.4",
      "section": "5",
      "title": "What specifically justifies moving to 3D?",
      "prompt": "Identify a question or response pattern that the simpler descriptions leave unresolved. Explain how a 3D experiment could address it and what additional cost it introduces. Is a 2D stage useful here, or would it introduce an unjustified approximation? Explain your proposed sequence.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A6.1",
      "section": "6",
      "title": "What parameters should be adjustable?",
      "prompt": "Would you invert for conductivity, resistivity, or a logarithmic transformation? Explain positivity, parameter scaling, and what a smoothness constraint means in the chosen variable. State the logarithm convention used in relevant files and settings.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A6.2",
      "section": "6",
      "title": "How do the simulation mesh and inversion parameterisation differ?",
      "prompt": "Explain the distinction even if the current workflow uses one parameter per Earth cell. Which regions are adjustable, fixed, or linked? How are air, seawater if present, and padding treated? What could go wrong if an important region is fixed incorrectly?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A6.3",
      "section": "6",
      "title": "How will you choose starting and reference models?",
      "prompt": "Explain their different roles and identify what ModEM actually uses in your configuration. What data or prior knowledge supports your choices? How would you test dependence on the starting model separately from dependence on the regularisation assumptions?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A6.4",
      "section": "6",
      "title": "Which physical assumptions might matter?",
      "prompt": "State assumptions about isotropy, permeability, source fields, displacement current, topography, and relevant external structures. Which are supported for this application? If an assumption is wrong, how might the inversion compensate through its recovered resistivity?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "mesh-check",
      "section": "7",
      "title": "Have you checked the numerical accuracy of your mesh?",
      "prompt": "Choose the option that describes your current work. Your choice determines the next question. This is a preparation check, not a scored test.",
      "starter": true,
      "type": "choice",
      "options": [
        {
          "value": "yes",
          "label": "Yes — I have compared predictions"
        },
        {
          "value": "no",
          "label": "No — I have not tested it yet"
        },
        {
          "value": "unsure",
          "label": "I am unsure how to test it"
        }
      ]
    },
    {
      "id": "mesh-yes",
      "section": "7",
      "title": "Explain your mesh convergence test",
      "prompt": "Which meshes did you compare? What did you keep fixed? How large were the changes in predicted responses relative to the assigned data uncertainties? Give the figure or run identifiers.",
      "starter": true,
      "type": "text",
      "when": {
        "id": "mesh-check",
        "equals": "yes"
      }
    },
    {
      "id": "mesh-no",
      "section": "7",
      "title": "Plan a small mesh comparison",
      "prompt": "Choose one fixed physical model. Describe an interior-refinement test, and how you would test boundary placement separately. What will you compare and how will you decide whether changes matter?",
      "starter": true,
      "type": "text",
      "when": {
        "id": "mesh-check",
        "equals": "no"
      }
    },
    {
      "id": "mesh-unsure",
      "section": "7",
      "title": "Start with a fixed model",
      "prompt": "Compute responses for the same resistivity distribution on your current mesh and a refined mesh. Differences reveal sensitivity to discretisation, not necessarily its full error. What response differences would you compare with the data uncertainties?",
      "starter": true,
      "type": "text",
      "when": {
        "id": "mesh-check",
        "equals": "unsure"
      }
    },
    {
      "id": "A7.1",
      "section": "7",
      "title": "What controls your proposed mesh?",
      "prompt": "Provide a plan view and vertical section showing stations, topography, the region of interest, fine-cell regions, padding, and boundaries. Justify horizontal widths, shallow layer thicknesses, vertical growth, and total extent using frequencies, plausible conductivity contrasts, geometry, and numerical checks.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A7.2",
      "section": "7",
      "title": "Why is station spacing insufficient as the only mesh criterion?",
      "prompt": "Consider shallow conductive structure, the shortest periods, topography, and interpolation of fields to receiver locations. Can a mesh be sufficiently detailed to represent an inversion model but still give inaccurate forward responses? Explain.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A7.3",
      "section": "7",
      "title": "How will you represent stations and interfaces?",
      "prompt": "Explain how actual station coordinates and elevations are represented by the modelling code, including interpolation or any relocation. How are the air–Earth interface, steep topography, and coastlines represented on this grid? What plots or tests would reveal a problematic representation?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A7.4",
      "section": "7",
      "title": "How will you choose and test the outer boundaries?",
      "prompt": "Explain the purpose of lateral, bottom, and air-region extents as applicable to the forward formulation. Which periods and plausible models are likely to be demanding? How would you test boundary influence separately from the effect of refining interior cells?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A7.5",
      "section": "7",
      "title": "What does refinement cost on a tensor-product grid?",
      "prompt": "Calculate the present cell count from the numbers of cells along the three axes. What happens if you double the number along each axis? Explain why adding a narrow coordinate interval can increase cell counts across the domain. Why need solver memory and runtime not scale linearly with cell count?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A7.6",
      "section": "7",
      "title": "How will you establish adequate numerical accuracy?",
      "prompt": "Design a comparison involving interior refinement, expanded boundaries, and tighter solver tolerance as separate tests. Keep the physical model as consistent as possible and explain how you transfer it between meshes. Compare response changes with assigned observational uncertainties. State your acceptance criterion and what the tests cannot establish.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A8.1",
      "section": "8",
      "title": "What objective is the inversion minimising?",
      "prompt": "Write a representative data-misfit-plus-regularisation objective and define its terms, weights, and normalisations. Explain how complex observations become a real-valued objective. Identify how the actual ModEM configuration represents model regularisation or covariance rather than assuming it matches a generic formula exactly.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A8.2",
      "section": "8",
      "title": "What assumptions does the regularisation impose?",
      "prompt": "Explain smallness relative to a reference model and spatial smoothness. What would horizontal versus vertical smoothing favour? How could an inappropriate constraint create, suppress, or smear a geological feature? If you interpret a penalty as a prior, what additional assumptions are needed?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A8.3",
      "section": "8",
      "title": "How will you choose regularisation strength?",
      "prompt": "Predict the consequences of very strong and very weak regularisation. What evidence would you use to select or adjust it? Explain why obtaining the smallest possible RMS is not a sufficient selection principle.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A8.4",
      "section": "8",
      "title": "What happens to regularisation when the grid changes?",
      "prompt": "If cells have different sizes, how should physical distances and volumes enter the intended constraint? Does retaining the same numerical settings necessarily retain the same effective smoothing? How would you check the meaning of your settings in ModEM?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A8.5",
      "section": "8",
      "title": "What does the target misfit mean?",
      "prompt": "Define the reported RMS or normalised misfit for the selected real data vector. Under what error assumptions might a normalised RMS near one be a useful reference? Why is it neither a universal guarantee of a good model nor an exact requirement for every fitted dataset?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A9.1",
      "section": "9",
      "title": "What simple forward benchmark will you run first?",
      "prompt": "Propose a homogeneous half-space or layered-Earth benchmark. State the expected responses under matching units and conventions, what errors you will measure, and which frequencies and components you will inspect. What would a failed comparison imply for proceeding to inversion?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A9.2",
      "section": "9",
      "title": "How will you test the setup with a synthetic structure?",
      "prompt": "Describe a small experiment with a known conductive or resistive body. Predict its qualitative response before running it. How would noise and a different or finer data-generation mesh make the recovery test more informative? Explain why successful recovery of one chosen model does not establish general resolution.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A9.3",
      "section": "9",
      "title": "What must be checked before launching the full ModEM run?",
      "prompt": "List the data, model, coordinate, mask, covariance, forward-control, and inversion-control checks relevant to your version and workflow. Which evidence shows the files are being read as intended? Include a pilot calculation, mesh plots, and initial predicted responses rather than relying only on successful file parsing.",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A9.4",
      "section": "9",
      "title": "How much will the proposed experiment cost?",
      "prompt": "Use a pilot calculation to estimate runtime and memory. Distinguish the cost of one forward evaluation from the cost of an inversion iteration and a full inversion. State hardware and parallel settings, key uncertainties in the estimate, the run budget, and the information that would justify continuing.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A10.1",
      "section": "10",
      "title": "Which outputs will you monitor?",
      "prompt": "Propose a compact set of diagnostics: objective terms, data misfit, residuals by period/component/station, solver behaviour, model changes, and physical bounds where relevant. What can each reveal that a single total RMS cannot?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A10.2",
      "section": "10",
      "title": "What would you do if progress stalls?",
      "prompt": "The RMS barely changes over many iterations. Give several possible explanations involving data, forward accuracy, optimisation, parameterisation, and regularisation. Choose the first inexpensive test that would help distinguish them. Explain why changing many settings together could obscure the diagnosis.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A10.3",
      "section": "10",
      "title": "What if the RMS looks acceptable but residuals remain structured?",
      "prompt": "Long-period responses are systematically biased and a conductor reaches the bottom boundary. Is the result ready for interpretation? Give competing explanations and design tests that distinguish boundary effects, model inadequacy, weighting issues, and geological structure.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A10.4",
      "section": "10",
      "title": "What does a failed or unstable run teach us?",
      "prompt": "A forward solve fails after a model update, or extreme resistivities appear. What evidence will you preserve? What would you inspect before restarting? State a criterion for stopping a run early and explain how you would make the next attempt informative.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A11.1",
      "section": "11",
      "title": "What makes a recovered feature credible?",
      "prompt": "Choose one feature and distinguish evidence supplied by observations from effects of parameterisation, reference model, and smoothing. What comparisons would test its necessity, position, extent, or amplitude? What is the difference between a visually clear feature and a well-constrained feature?",
      "starter": true,
      "type": "text"
    },
    {
      "id": "A11.2",
      "section": "11",
      "title": "What can similarly fitting models tell us?",
      "prompt": "Two models fit within the assigned errors but have different conductor depths, thicknesses, or resistivities. What trade-offs might explain this? Which further tests or observations could help? Does your collection of alternative inversions constitute posterior samples or a quantified probability distribution? Explain.",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A11.3",
      "section": "11",
      "title": "How do sensitivity, resolution, and uncertainty differ?",
      "prompt": "Explain each in the context of one feature. Why is a small cell not evidence of high resolution? Why do a sensitivity map, a checkerboard test, and a posterior uncertainty estimate answer different questions?",
      "starter": false,
      "type": "text"
    },
    {
      "id": "A11.4",
      "section": "11",
      "title": "What uncertainty remains in geological interpretation?",
      "prompt": "Suppose a conductive region is recovered consistently. What additional information is needed to interpret fluids, melt, mineralisation, or another cause? Which uncertainties belong to the electrical model and which belong to the relationship between electrical properties and geology? Write a conclusion that reflects those limits.",
      "starter": false,
      "type": "text"
    }
  ]
};
