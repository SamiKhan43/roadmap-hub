(function () {
  "use strict";

  var lessons = [
    {
      number:"01", title:"How Artificial Intelligence Works", time:"25–35 min",
      intro:"Learn what happens inside an AI system and why data, models and software work together to produce useful outputs.",
      content:
        '<h2>What happens inside an AI system?</h2>'+
        '<p>An AI system is a piece of software that receives information, transforms it using a trained model or other computational rules, and produces an output. The output might be a label, number, ranking, decision suggestion or piece of generated content.</p>'+
        '<p>A system can contain much more than a model. It may include code that checks data, prepares inputs, calls a model, filters unsafe or invalid results and presents the result to a person or application. The model is important, but it is only one component.</p>'+
        '<blockquote><strong>Core idea:</strong> A model turns structured information into an output. The surrounding application decides how that output is used.</blockquote>'+
        '<h2>Traditional programming versus AI</h2>'+
        '<p>Traditional software follows rules written by a developer. A program that calculates a total from line items uses explicit instructions. An AI approach is useful when the correct response depends on patterns that are difficult to describe with a few fixed rules.</p>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Traditional programming</th><th>AI-based programming</th></tr></thead><tbody><tr><td>Developer writes rules directly.</td><td>Learning process creates or adjusts a model from examples.</td></tr><tr><td>Best when behavior is clear and stable.</td><td>Useful when patterns are present in data but difficult to specify manually.</td></tr><tr><td>Result follows the written instructions.</td><td>Result follows learned parameter values and the current input.</td></tr><tr><td>Changes usually require code updates.</td><td>Changes may require data, retraining or model configuration.</td></tr></tbody></table></div>'+
        '<p>These approaches are not opposites. A real application often combines both. An email system may use fixed rules for authentication and security, a trained model for spam likelihood, and application code to decide the final folder.</p>'+
        '<h2>A basic AI workflow</h2>'+
        '<div class="haw-flow" style="--haw-flow-count:5"><div class="haw-flow-step">New or collected data</div><div class="haw-flow-step">Prepare examples</div><div class="haw-flow-step">Training</div><div class="haw-flow-step">Trained model</div><div class="haw-flow-step">Inference and output</div></div>'+
        '<p>During training, examples show the learning system what good or typical outputs look like. The process adjusts model parameters so future inputs are handled more effectively. After training, the model is used in <strong>inference</strong>: it receives a new input and produces an output.</p>'+
        '<h3>Why this sequence matters</h3>'+
        '<p>Training and inference have different goals. Training builds or changes the model. Inference uses an existing model to answer a new request. Many misunderstandings happen because these stages are treated as the same process.</p>'+
        '<h2>A real example: identifying spam</h2>'+
        '<p>Suppose an email provider wants to detect unwanted messages. It starts with previously reviewed emails, including messages known to be spam and legitimate messages. A preparation step converts text and other available information into a form the model can process.</p>'+
        '<ol><li>The provider separates input data and known categories.</li><li>The training process compares the model’s predictions with the known categories.</li><li>It adjusts parameters to reduce repeated mistakes.</li><li>The trained model receives a new email.</li><li>The model returns a spam score or classification.</li><li>The email application applies a rule or threshold, such as placing a high-risk message in the spam folder.</li></ol>'+
        '<p>The model does not inspect an email as a person does. It processes the representation of the message according to patterns learned from examples.</p>'+
        '<h2>Common misunderstandings</h2>'+
        '<h3>AI does not always learn during use</h3>'+
        '<p>A deployed model may accept every interaction without changing. Some products continuously collect feedback and retrain later, but that is a separate operational process.</p>'+
        '<h3>A correct answer is not proof of understanding</h3>'+
        '<p>An AI system may produce a useful answer because it matches patterns in data. That does not prove it has human-like awareness of the question or the world.</p>'+
        '<h3>More automation does not remove the surrounding system</h3>'+
        '<p>Validation, permissions, monitoring, logging and human review remain important. A model is a component in a system that has legal, practical and safety responsibilities.</p>'+
        '<h2>Further learning</h2><p><a href="https://developers.google.com/machine-learning/crash-course" target="_blank" rel="noopener noreferrer">Google Machine Learning Crash Course</a> provides a deeper progression into machine learning concepts. <a href="https://www.ibm.com/think/topics/artificial-intelligence" target="_blank" rel="noopener noreferrer">IBM</a> and <a href="https://learn.microsoft.com/en-us/training/modules/get-started-ai-fundamentals/" target="_blank" rel="noopener noreferrer">Microsoft Learn</a> also offer introductory explanations.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>An AI system receives input, processes it with learned or fixed logic and returns an output.</li><li>Models are learned components, not the entire application.</li><li>Training uses examples to adjust the model; inference uses the trained model on new inputs.</li><li>Real AI applications combine learned behavior with ordinary software and safeguards.</li></ul></section>'
    },
    {
      number:"02", title:"Understanding AI Models", time:"30–40 min",
      intro:"Understand what a model is, what it contains and how it turns an input into a prediction or generated response.",
      content:
        '<h2>What is an AI model?</h2>'+
        '<p>An AI model is a computational object that has been given parameters and a defined processing method. When supplied with an input, it produces an output according to those parameters. A model’s usefulness comes from parameters that represent patterns learned from data.</p>'+
        '<p>A useful analogy is a <strong>pattern-matching machine</strong>, although the analogy is imperfect for every kind of AI. The important point is that a model is not the same as the dataset used to train it. It stores a compact representation of learned behavior, while its original examples may no longer be directly available inside it.</p>'+
        '<h2>What does a model contain?</h2>'+
        '<p>At a conceptual level, a trained model contains:</p>'+
        '<ul><li><strong>Parameters:</strong> values adjusted during training.</li><li><strong>Model structure:</strong> the form of the computation, such as a rule, equation or network of operations.</li><li><strong>Input processing:</strong> steps that convert raw information into a model-ready representation.</li><li><strong>Output processing:</strong> steps that convert raw results into probabilities, classes, numbers or text.</li></ul>'+
        '<p>Some systems also include metadata, configuration and software around the model. A deployed model file or service may include preprocessing and postprocessing behavior in addition to the core computation.</p>'+
        '<h2>Models as learned representations</h2>'+
        '<p>Training creates parameter values that make a model useful across many examples, not just one. For example, a house-price model may learn that, within its training population, larger homes tend to have higher prices. It does not store a copy of every home. It stores relationships that it can apply to new input.</p>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Input</th><th>Model task</th><th>Example output</th></tr></thead><tbody><tr><td>Email text</td><td>Classify</td><td>Spam or not spam</td></tr><tr><td>House size and location</td><td>Predict a number</td><td>Estimated price</td></tr><tr><td>Image pixels</td><td>Recognize patterns</td><td>Objects or scene categories</td></tr><tr><td>Text prompt</td><td>Generate language</td><td>A continuation or answer</td></tr></tbody></table></div>'+
        '<h2>Inputs and outputs</h2>'+
        '<p>The model input is the information supplied for a task. The input must be represented in the format the model expects. An image model expects pixel information, a text model receives tokenized text, and a tabular model expects values for named features.</p>'+
        '<p>The raw output is often not the final user-facing answer. A classifier may output several scores, with the largest score used as a predicted category. A language model may output token probabilities, and the application repeatedly selects or samples tokens to form a response.</p>'+
        '<h2>Different kinds of AI models</h2>'+
        '<h3>Predictive models</h3><p>These estimate a category or numeric value from input. Examples include fraud detection and house-price prediction.</p>'+
        '<h3>Generative models</h3><p>These generate new content such as text, images or audio. Their outputs are produced from learned patterns and a user prompt or other context.</p>'+
        '<h3>Models that rank or retrieve</h3><p>These compare items and place the most relevant ones first, as in search and recommendation systems.</p>'+
        '<p>The categories overlap. A recommendation system may use one model to represent items and another to rank candidates. A generative chatbot may combine a language model with search, rules and safety components.</p>'+
        '<h2>Common misunderstandings</h2>'+
        '<blockquote><strong>Model versus data:</strong> Training data teaches the model, but the trained model is not simply a copy of the database.</blockquote>'+
        '<p>Another misunderstanding is that a model returns the “correct answer” in every situation. A model returns a result based on learned patterns, and the result may be uncertain or unsuitable outside its intended context.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>A model is a computational object containing parameters and processing logic.</li><li>It is trained to represent useful patterns rather than memorize a single answer.</li><li>Inputs and outputs must be prepared in the model’s expected format.</li><li>Predictive, generative and ranking models solve different tasks.</li></ul></section>'
    },
    {
      number:"03", title:"Data: The Foundation of AI", time:"30–40 min",
      intro:"Learn how datasets, examples, features and labels become the information a model uses to learn.",
      content:
        '<h2>What is data in AI?</h2>'+
        '<p>AI data is information stored in a form that a system can use. It might be text, images, audio, sensor measurements or rows in a table. A data point is an individual example; a dataset is a collection of examples.</p>'+
        '<p>Data is also the basis for evaluation. We can use a dataset to show how a model behaves before deciding whether it is ready for use.</p>'+
        '<h2>Why AI needs data</h2>'+
        '<p>A model needs information to discover patterns and set parameter values. Different learning settings use data differently. In supervised learning, examples include a known target. In unsupervised learning, a system finds structure without those targets. This module focuses on the general role of data rather than moving into full algorithm study.</p>'+
        '<h2>Examples, features and labels</h2>'+
        '<p>Consider a simple house-price table:</p>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Example</th><th>Area</th><th>Rooms</th><th>Price label</th></tr></thead><tbody><tr><td>House A</td><td>900 sq ft</td><td>2</td><td>$180,000</td></tr><tr><td>House B</td><td>1,400 sq ft</td><td>3</td><td>$260,000</td></tr><tr><td>House C</td><td>1,900 sq ft</td><td>4</td><td>$340,000</td></tr></tbody></table></div>'+
        '<p><strong>Features</strong> are the input measurements used to make a prediction. Area and rooms are features. A <strong>label</strong> is the known target associated with a training example. Price is the label for supervised house-price learning.</p>'+
        '<p>The term “feature” can also refer to a prepared representation. Raw text might become word counts or a numeric embedding; raw pixels might become processed image information. The exact representation depends on the model.</p>'+
        '<h2>Training data and inference inputs</h2>'+
        '<p><strong>Training data</strong> is used to teach or adjust a model. An <strong>inference input</strong> is new information supplied after training. The model should not treat the inference input as additional training unless a separate learning process is deliberately enabled.</p>'+
        '<div class="haw-flow" style="--haw-flow-count:4"><div class="haw-flow-step">Raw examples</div><div class="haw-flow-step">Cleaning and preparation</div><div class="haw-flow-step">Features</div><div class="haw-flow-step">Training or inference</div></div>'+
        '<h2>Data quality matters</h2>'+
        '<p>High volume does not guarantee high quality. Useful data is relevant to the task, representative of situations the model will encounter, accurate enough for its purpose and handled with appropriate privacy controls.</p>'+
        '<h3>Sources of poor data</h3>'+
        '<ul><li>Missing or incorrectly measured values.</li><li>Duplicate examples that overrepresent a small set of situations.</li><li>Outdated information that no longer reflects real-world conditions.</li><li>Labels created with inconsistent rules.</li><li>Unintentional underrepresentation of important groups or environments.</li><li>Formatting that makes similar examples appear different to the model.</li></ul>'+
        '<h2>How poor data changes results</h2>'+
        '<p>Model behavior reflects the examples and labels it receives. Incorrect labels teach incorrect relationships. A dataset that only contains daytime images may lead to poor nighttime performance. Sensitive historical decisions may teach a model to reproduce past bias.</p>'+
        '<p>Data collection should therefore be treated as an engineering and policy decision, not just a technical preprocessing step.</p>'+
        '<h2>Trainable examples versus inference context</h2>'+
        '<p>For a generative chatbot, the immediate prompt is the inference input, not guaranteed training data. The model uses context supplied during the request, while learned behavior comes from parameter values created during training. This distinction prevents a common false assumption that the model permanently remembers every message.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Data is the collection of examples a system learns from or receives for inference.</li><li>Features describe inputs; labels describe known targets in supervised data.</li><li>Training data and new inference inputs serve different purposes.</li><li>Data quality, representativeness and labels strongly influence model behavior.</li></ul></section>'
    },
    {
      number:"04", title:"How AI Training Works", time:"35–45 min",
      intro:"Trace how examples, predictions and errors allow a model to adjust parameters during learning.",
      content:
        '<h2>What is training?</h2>'+
        '<p>Training is the process of changing a model’s parameters so it performs a task better on examples. The learning system starts with parameters, receives examples, produces predictions and compares those predictions with targets. It then adjusts parameters to reduce error.</p>'+
        '<p>The starting parameters may be initialized randomly or loaded from a previously trained model. The training process does not need to understand examples the way a person does; it follows a repeatable numerical procedure.</p>'+
        '<h2>Predictions and errors</h2>'+
        '<p>Suppose a model predicts a house price. For a house with a true price of $260,000, the model predicts $235,000. The error is $25,000 in this simple example. A training algorithm needs a way to turn this difference into a useful signal for adjusting parameters.</p>'+
        '<p>For a classifier, the signal might compare a predicted spam probability with the known label “spam.” For text generation, the training process may compare the model’s probability for a correct next token with the observed text.</p>'+
        '<h2>Loss at a conceptual level</h2>'+
        '<p>A <strong>loss function</strong> is a rule that summarizes how wrong a set of predictions is. A low loss means the predictions fit the current examples better under that rule. A high loss means the current parameter settings produce larger or more frequent mistakes.</p>'+
        '<p>Loss is a training measurement, not automatically a complete measure of usefulness. It may ignore fairness, cost, privacy or whether users trust the result. A system can reduce a loss function while still behaving poorly in real use.</p>'+
        '<h2>How parameters change</h2>'+
        '<p>The training procedure uses the loss to estimate which parameter changes may reduce it. This process is repeated across many examples. The rate and size of parameter updates are controlled by training settings such as learning rate.</p>'+
        '<div class="haw-flow" style="--haw-flow-count:5"><div class="haw-flow-step">Model parameters</div><div class="haw-flow-step">Input example</div><div class="haw-flow-step">Prediction</div><div class="haw-flow-step">Loss from error</div><div class="haw-flow-step">Adjusted parameters</div></div>'+
        '<h2>Iterations and epochs</h2>'+
        '<p>An <strong>iteration</strong> or update step uses one batch of examples, depending on the training implementation. An <strong>epoch</strong> is one pass through the full training dataset. Multiple epochs allow the model to see examples repeatedly, but more passes can also lead to overfitting if the process is not checked against separate data.</p>'+
        '<h2>Small numerical example</h2>'+
        '<p>Imagine a model predicts a house price with the simple rule:</p>'+
        '<blockquote><strong>predicted price</strong> = 100 × area (thousands of square feet represented in a simple unit)</blockquote>'+
        '<p>If the first house has an area value of 2 and should cost 260, the predicted value might be 200. An error or loss would guide the training process to adjust the multiplier. We are not treating this small rule as a real pricing model; it only shows how an error can lead to parameter adjustment.</p>'+
        '<h2>What repeated training achieves</h2>'+
        '<p>After many examples and updates, the model may settle into parameter values that reduce loss on a broad set of training situations. This does not guarantee the model will behave well on future cases. Generalization is checked using validation and test data, discussed in lesson 06.</p>'+
        '<h2>Common misconceptions</h2>'+
        '<p><strong>Training is not the model answering questions once and remembering them.</strong> It is a controlled optimization process. <strong>A low training loss is not proof of real-world quality.</strong> It only shows that the model fits the examples and loss rule used during training.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Training repeatedly compares predictions with known targets.</li><li>Loss expresses prediction error in a form an algorithm can optimize.</li><li>Parameters are updated to reduce loss.</li><li>Epochs describe passes through training data, not guaranteed improvements.</li></ul></section>'
    },
    {
      number:"05", title:"Parameters and Weights", time:"25–35 min",
      intro:"Learn what parameters, weights and biases represent and why parameter count is only part of model scale.",
      content:
        '<h2>What are parameters?</h2>'+
        '<p>A parameter is a value the model learns or adjusts during training. Parameters determine how input is combined and transformed before an output is produced.</p>'+
        '<p>In a simple linear model, the result may be calculated by multiplying each feature by a parameter and adding another parameter called the bias. For example:</p>'+
        '<blockquote><strong>Estimated price</strong> = weight × area + bias</blockquote>'+
        '<p>In this expression, the area is an input feature. The weight controls how strongly area affects the result. The bias shifts the whole result. The same model structure can produce different predictions after its weight and bias are changed.</p>'+
        '<h2>Weights and biases</h2>'+
        '<p>A <strong>weight</strong> is a parameter that controls the influence of an input or intermediate representation. A <strong>bias</strong> is a separate parameter that shifts a model’s output.</p>'+
        '<p>A road-speed predictor might use a positive weight for road capacity and another weight for congestion. The weights do not necessarily represent simple real-world causes because a model can combine many signals and learn correlations.</p>'+
        '<h2>How parameters influence output</h2>'+
        '<p>In a tabular model, parameters may make one feature more important than another. In a language model, parameters affect relationships among large numbers of intermediate representations. We should not claim that a particular parameter stores one complete concept. A concept is usually distributed across many parameters and learned representations.</p>'+
        '<h2>Why models have different parameter counts</h2>'+
        '<p>Parameter count depends on model structure, the size of the input representation and the number of operations. A small classifier may have thousands of parameters. A large language model may have billions or trillions, depending on architecture and counting conventions.</p>'+
        '<p>More parameters can provide capacity to represent complex patterns, but they do not guarantee better quality. Small, carefully designed models can outperform larger ones for a specific task, especially when data is limited or the task is narrow.</p>'+
        '<h2>What billions of parameters means</h2>'+
        '<p>A billion-parameter model has around one billion learned numeric values in the model, though the exact count and storage format vary. These values require memory for loading and computation. They may be stored in full or lower precision formats.</p>'+
        '<p>Parameter count is therefore related to model size and compute cost, but it is not a complete score of intelligence or usefulness.</p>'+
        '<h2>Parameters versus hyperparameters</h2>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Parameters</th><th>Hyperparameters</th></tr></thead><tbody><tr><td>Learned from training data.</td><td>Chosen by a developer or search process.</td></tr><tr><td>Stored by the trained model.</td><td>Describe training or model configuration.</td></tr><tr><td>Examples: weights and biases.</td><td>Examples: learning rate, batch size, number of layers.</td></tr><tr><td>Changed continuously during training.</td><td>Usually changed between training runs.</td></tr></tbody></table></div>'+
        '<p>Technical vocabulary differs across frameworks, but the distinction remains useful: parameters are learned values; hyperparameters control how learning or the model structure is configured.</p>'+
        '<h2>Common misunderstandings</h2>'+
        '<p><strong>A weight is not necessarily a human-readable rule.</strong> It is a numeric value within a model. <strong>A model with more parameters is not automatically better.</strong> Data quality, architecture and evaluation matter. <strong>Billion-parameter totals are not the same as skill.</strong> They describe scale, not guaranteed capability.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Parameters are numeric values learned during training.</li><li>Weights scale inputs or representations; biases shift outputs.</li><li>Complex concepts are usually distributed across many parameters.</li><li>Parameter count describes scale, not intelligence or guaranteed quality.</li><li>Hyperparameters configure the learning process or model structure.</li></ul></section>'
    },
    {
      number:"06", title:"Training, Validation and Testing", time:"30–40 min",
      intro:"Understand why data is divided, and how training, validation and testing answer different evaluation questions.",
      content:
        '<h2>Why divide data?</h2>'+
        '<p>A model can appear impressive when evaluated on the same examples it learned from. That result mainly shows how well it remembered or fit the training set, not whether it can handle new situations. Separate datasets give more honest evidence.</p>'+
        '<h2>The three common roles</h2>'+
        '<h3>Training set</h3><p>The training set supplies examples used to adjust model parameters. It teaches patterns and updates weights.</p>'+
        '<h3>Validation set</h3><p>The validation set is used to compare model settings or training choices. Developers may choose a hyperparameter, architecture or training method based on validation performance. The validation set should not be treated as completely unseen forever, because repeated tuning can leak information into the final model.</p>'+
        '<h3>Test set</h3><p>The test set is reserved for a final assessment of a training and selection process. It should be used only after major design choices are complete, so it provides a less biased estimate of future performance.</p>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Data role</th><th>What it is used for</th><th>What it does not prove</th></tr></thead><tbody><tr><td>Training</td><td>Adjust parameters.</td><td>Performance on genuinely new cases.</td></tr><tr><td>Validation</td><td>Compare configurations and tune choices.</td><td>That the final model is ready without further evaluation.</td></tr><tr><td>Test</td><td>Final estimate after selection.</td><td>Every future real-world condition.</td></tr></tbody></table></div>'+
        '<h2>Why training scores are misleading</h2>'+
        '<p>A model has direct access to the training examples during optimization. It can fit noise or memorize repeated inputs. Good training accuracy does not mean it generalizes.</p>'+
        '<p>A simple analogy is a student who sees every exam question and memorizes the answers, but never learns the concepts. The school exam cannot measure understanding if the same questions were used during practice.</p>'+
        '<h2>How we check whether the model learned</h2>'+
        '<p>We evaluate it on examples with known targets that were not used to update parameters. We then compare appropriate metrics for the task. Accuracy can be insufficient for unbalanced data. A fraud detector may have high accuracy by predicting “not fraud” for almost everything, yet miss nearly every fraud case.</p>'+
        '<p>A useful evaluation therefore considers the task’s costs and user needs: precision, recall, error type, calibration or human-review outcomes may matter alongside simple accuracy.</p>'+
        '<h2>Overfitting and underfitting</h2>'+
        '<h3>Underfitting</h3><p>The model is too simple or insufficiently trained to capture useful patterns.</p>'+
        '<h3>Overfitting</h3><p>The model fits training details or noise so closely that performance falls on new data.</p>'+
        '<h3>Balanced generalization</h3><p>A good model captures stable patterns while remaining reliable across appropriate validation and test examples.</p>'+
        '<div class="haw-flow" style="--haw-flow-count:4"><div class="haw-flow-step">Prepare data</div><div class="haw-flow-step">Train on training set</div><div class="haw-flow-step">Tune using validation set</div><div class="haw-flow-step">Assess once on test set</div></div>'+
        '<h2>Common misunderstandings</h2>'+
        '<p><strong>Validation is not always a fixed third table.</strong> In small datasets, teams may use cross-validation, but the principle remains: evaluation must measure generalization, and information used to tune the model should be kept separate from the final test evidence.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Training data adjusts parameters.</li><li>Validation data helps compare training choices and hyperparameters.</li><li>Test data provides a final estimate after selection.</li><li>Training scores are not enough to establish generalization.</li><li>The right metric depends on the task and the cost of errors.</li></ul></section>'
    },
    {
      number:"07", title:"Inference: How AI Produces Results", time:"30–40 min",
      intro:"Follow a new input from preparation through model computation to a usable output.",
      content:
        '<h2>What is inference?</h2>'+
        '<p>Inference is the process of using a trained model to produce a result for new input. It does not usually change the model’s parameters. The application loads or calls the model, supplies prepared input and receives output.</p>'+
        '<p>Training and inference have different operational priorities. Training is often a long, data-heavy process. Inference is optimized for response time, throughput and the cost of each request.</p>'+
        '<h2>The inference workflow</h2>'+
        '<div class="haw-flow" style="--haw-flow-count:6"><div class="haw-flow-step">User or application input</div><div class="haw-flow-step">Validation and preprocessing</div><div class="haw-flow-step">Model-ready representation</div><div class="haw-flow-step">Model computation</div><div class="haw-flow-step">Post-processing</div><div class="haw-flow-step">Final output</div></div>'+
        '<h3>1. Receive input</h3><p>The application receives text, an image, sensor values or another request. It first checks whether the input is valid for the service.</p>'+
        '<h3>2. Process the input</h3><p>The system cleans, encodes or normalizes the input in the same way used during training. This is essential: a mismatch between training preparation and inference preparation can degrade results.</p>'+
        '<h3>3. Run model computation</h3><p>The model applies its parameter values to the prepared input. In a classifier, it may calculate several scores. In a language model, it may calculate probabilities for possible next tokens.</p>'+
        '<h3>4. Convert output into a result</h3><p>The application maps raw values into a user-facing result. A class index becomes “spam,” a probability becomes a confidence label, and token probabilities become text through a sampling or selection process.</p>'+
        '<h2>Example: a house-price prediction</h2>'+
        '<p>A trained model is given a new house with 1,600 square feet and three rooms. The application validates the numbers, formats them consistently and sends them to the model. The model produces an estimate, such as $295,000. The application adds formatting and clearly presents the value as an estimate, not a guaranteed price.</p>'+
        '<h2>Example: a chatbot request</h2>'+
        '<p>When a user asks a chatbot a question, the application prepares the prompt and relevant conversation context. It sends that information to a language model, which produces token probabilities and then a sequence of generated tokens. The application may apply moderation, remove unsupported tool calls or add a citation-checking step before showing the response.</p>'+
        '<p>Generated text is not fetched from a database in the same way as a search result. It is created by computation that uses learned parameters and the current context. It may be inaccurate even if it is fluent.</p>'+
        '<h2>Training versus inference</h2>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Training</th><th>Inference</th></tr></thead><tbody><tr><td>Uses examples to adjust parameters.</td><td>Uses existing parameters to handle input.</td></tr><tr><td>Usually evaluated by loss and validation.</td><td>Measured by latency, cost and output quality.</td></tr><tr><td>Can occur offline or on scheduled runs.</td><td>Often occurs as a real-time service.</td></tr><tr><td>May be expensive and data-intensive.</td><td>May need repeated fast and reliable execution.</td></tr></tbody></table></div>'+
        '<h2>Common misunderstandings</h2>'+
        '<p><strong>The model is not necessarily learning from every chat message.</strong> Inference may update no weights. <strong>Confidence is not always accuracy.</strong> A system can be highly confident and wrong. <strong>Inference is more than a forward calculation.</strong> Production behavior depends on preprocessing, postprocessing and surrounding safeguards.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Inference applies a trained model to a new input.</li><li>Preprocessing must match the model’s expected format.</li><li>Postprocessing turns raw model output into a usable result.</li><li>Training changes parameters; ordinary inference normally does not.</li><li>Chatbots and classifiers can have similar inference stages but different output generation methods.</li></ul></section>'
    },
    {
      number:"08", title:"How AI Models Improve", time:"35–45 min",
      intro:"Understand the practical ways teams diagnose weak results and improve a model without assuming more training always helps.",
      content:
        '<h2>Why the first model may perform poorly</h2>'+
        '<p>The first model is usually a baseline, not the final result. It may use incomplete features, inconsistent labels or too little representative data. The model structure may be too simple for the task, or validation may reveal that it is too sensitive to the training set.</p>'+
        '<p>Improvement begins with diagnosis. A team first identifies what kind of failure is occurring: missing data, labeling problems, weak features, distribution shift or a poorly matched metric.</p>'+
        '<h2>Learning from errors</h2>'+
        '<p>Error analysis groups incorrect predictions and asks why they occurred. A spam model may fail on newsletters, multilingual messages or short messages. A vision model may struggle in low light or unusual angles. The failures reveal which aspects of the system need attention.</p>'+
        '<p>Adding examples only for one failure category can change a model’s behavior in unexpected ways. Improvements should be tested against validation and test data to show that they generalize.</p>'+
        '<h2>Model evaluation</h2>'+
        '<p>Evaluation answers whether the model meets practical requirements. Teams may examine overall metrics and individual subgroups or scenarios. This is particularly important because a strong average can hide poor performance on rare but important cases.</p>'+
        '<h2>Roles for better data</h2>'+
        '<p>Better data often has more impact than adding complexity. Useful improvements include fixing labels, removing duplicates, collecting missing scenarios, representing the target consistently and reducing leakage between datasets.</p>'+
        '<p><strong>Data leakage</strong> happens when information unavailable at prediction time enters training or evaluation. For example, including a future date or the test outcome as a feature can make a model look artificially strong.</p>'+
        '<h2>Hyperparameters</h2>'+
        '<p>Hyperparameters control model capacity or training behavior. Learning rate, regularization settings and model depth are examples. A poor learning-rate choice can make training unstable or slow. A different architecture or capacity might help, but the gain must be demonstrated on validation data.</p>'+
        '<h2>Does more training always help?</h2>'+
        '<p>No. More epochs can improve a fit until validation performance stops improving. Beyond that point, extra training can overfit the training set and reduce generalization. This is why training curves and early stopping are useful.</p>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>Problem</th><th>Possible improvement</th><th>What to verify</th></tr></thead><tbody><tr><td>Wrong or inconsistent labels</td><td>Review and correct data.</td><td>Annotation quality and agreement.</td></tr><tr><td>Missing real-world situations</td><td>Collect representative examples.</td><td>Performance on those situations.</td></tr><tr><td>Training and validation leakage</td><td>Separate data by a meaningful boundary.</td><td>Realistic final evaluation.</td></tr><tr><td>Overfitting</td><td>Improve data or regularize model capacity.</td><td>Validation and test performance.</td></tr><tr><td>Poor metric</td><td>Choose a measure tied to task cost.</td><td>That optimization reflects user impact.</td></tr></tbody></table></div>'+
        '<h2>A practical improvement cycle</h2>'+
        '<div class="haw-flow" style="--haw-flow-count:6"><div class="haw-flow-step">Measure</div><div class="haw-flow-step">Analyze errors</div><div class="haw-flow-step">Change data or model</div><div class="haw-flow-step">Retrain</div><div class="haw-flow-step">Validate</div><div class="haw-flow-step">Compare cost and risk</div></div>'+
        '<p>Improvement should include deployment considerations. A highly accurate model may be too slow, expensive or difficult to update. A useful solution balances quality, cost, latency and maintainability.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>Start by diagnosing the kind of failure.</li><li>Error analysis is more informative than adding complexity blindly.</li><li>Better, representative data often outweighs sheer volume.</li><li>Hyperparameter tuning should be evaluated on held-out data.</li><li>More training can harm generalization through overfitting.</li></ul></section>'
    },
    {
      number:"09", title:"Limitations of AI Models", time:"30–40 min",
      intro:"Learn why AI systems make mistakes, how bias and uncertainty appear and why human verification remains important.",
      content:
        '<h2>Why AI can make mistakes</h2>'+
        '<p>An AI model can make mistakes because training data is incomplete or inaccurate, because the task has ambiguous examples, or because new inputs differ from the training population. A model has no direct guarantee that learned patterns remain valid outside the conditions it observed.</p>'+
        '<p>It also has no built-in fact-checking process unless one is added. A classifier maps input to a learned output, and a generative model may produce fluent text from probabilities. Both can produce wrong results.</p>'+
        '<h2>Hallucinations at a conceptual level</h2>'+
        '<p>In generative AI, a <strong>hallucination</strong> is a generated statement that is unsupported, fabricated or inconsistent with the available information. The model is not intentionally lying; it is continuing or composing text using learned patterns and context.</p>'+
        '<p>Hallucinations are more likely when a prompt asks for information outside the model’s reliable knowledge, when evidence is missing or when a system lacks retrieval or verification mechanisms. Human review and trusted sources are therefore essential for important claims.</p>'+
        '<h2>Bias in training data</h2>'+
        '<p>Bias can enter data collection, labeling, sampling or model selection. A hiring dataset that reflects historical discrimination can teach a model to reproduce that discrimination. A health dataset that underrepresents a population may lead to worse performance for that population.</p>'+
        '<p>Bias is not always visible from average accuracy. Evaluation should examine relevant subgroups and real outcomes, while governance teams decide what decisions the system is allowed to influence.</p>'+
        '<h2>Uncertainty in predictions</h2>'+
        '<p>Many models produce probabilities or scores. A probability is a model-specific estimate, not guaranteed truth and not always well-calibrated. A 70% confidence score can still correspond to a 50% real success rate if the model is poorly calibrated.</p>'+
        '<p>For high-stakes use, teams may require a rejection option, uncertainty threshold or human review instead of forcing every input into a confident answer.</p>'+
        '<h2>AI does not understand like a human</h2>'+
        '<p>Models can recognize statistical patterns and generate useful responses without consciousness or real-world experience. They can fail on small wording changes or situations that are obvious to people. This does not mean they are useless; it means their behavior should not be interpreted as human understanding.</p>'+
        '<h2>Human verification matters</h2>'+
        '<div class="haw-table-wrap"><table><thead><tr><th>System task</th><th>Limit</th><th>Useful safeguard</th></tr></thead><tbody><tr><td>Summarize documents</td><td>May omit or alter details.</td><td>Check against the source.</td></tr><tr><td>Recommend decisions</td><td>May reflect bias or missing context.</td><td>Human review and appeal.</td></tr><tr><td>Generate code</td><td>May contain subtle defects.</td><td>Tests and security review.</td></tr><tr><td>Medical or financial support</td><td>May be unsafe or outdated.</td><td>Qualified professional oversight.</td></tr></tbody></table></div>'+
        '<p>Human verification is especially important when mistakes are costly, the decision affects people or the information must be traceable.</p>'+
        '<h2>Common misunderstandings</h2>'+
        '<blockquote><strong>Hallucination is not the same as an uncertain guess in every system.</strong> It specifically describes unsupported or false generated content.</blockquote>'+
        '<p><strong>Uncertainty is not solved only by adding “I’m not sure.”</strong> The system also needs appropriate evidence, calibrated decisions and safe fallback behavior.</p>'+
        '<section class="haw-summary"><h2>Key takeaways</h2><ul><li>AI results are conditional on data, model design and operating conditions.</li><li>Generative hallucinations require source checking and retrieval or verification when important.</li><li>Bias can arise throughout the data and evaluation process.</li><li>Model confidence does not guarantee correctness or calibration.</li><li>Human oversight remains essential for high-stakes decisions.</li></ul></section>'
    }
  ];

  var filenames = [
    "01-how-ai-works.html","02-understanding-ai-models.html","03-data-and-ai.html",
    "04-how-ai-training-works.html","05-parameters-and-weights.html","06-training-validation-testing.html",
    "07-inference.html","08-how-models-improve.html","09-limitations-of-ai.html"
  ];

  function slugify(text) {
    return text.toLowerCase().replace(/<[^>]*>/g,"").replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"") || "section";
  }

  function addHeadingIds(content, prefix) {
    var counts = {};
    var output = content.replace(/<h([23])>(.*?)<\/h\1>/g, function (_, level, text) {
      var base = slugify(text);
      var count = counts[base] || 0;
      counts[base] = count + 1;
      var id = (prefix ? prefix + "-" : "") + (count ? base + "-" + (count + 1) : base);
      return '<h' + level + ' id="' + id + '">' + text + '</h' + level + '>';
    });
    return {html:output, counts:counts};
  }

  function renderLesson(index) {
    var lesson = lessons[index];
    var transformed = addHeadingIds(lesson.content);
    var headings = [];
    var temp = document.createElement("div");
    temp.innerHTML = transformed.html;
    Array.prototype.forEach.call(temp.querySelectorAll("h2,h3"), function (heading) {
      headings.push({id:heading.id, text:heading.textContent, level:heading.tagName === "H2" ? 2 : 3});
    });

    var toc = headings.map(function (heading) {
      return '<a href="#' + heading.id + '" data-level="' + heading.level + '">' + heading.text + '</a>';
    }).join("");

    var previous = index > 0
      ? '<a href="./' + filenames[index - 1] + '"><span class="haw-pagination-label">Previous lesson</span><span class="haw-pagination-title">' + lessons[index - 1].title + '</span></a>'
      : '<a href="./index.html"><span class="haw-pagination-label">Previous page</span><span class="haw-pagination-title">How AI Works overview</span></a>';
    var next = index < lessons.length - 1
      ? '<a href="./' + filenames[index + 1] + '"><span class="haw-pagination-label">Next lesson</span><span class="haw-pagination-title">' + lessons[index + 1].title + '</span></a>'
      : '<a href="./index.html"><span class="haw-pagination-label">Module complete</span><span class="haw-pagination-title">Return to How AI Works</span></a>';

    document.title = lesson.title + " | Roadmap Hub";
    document.getElementById("lesson-root").innerHTML =
      '<div class="haw-progress-line" aria-hidden="true"><span id="haw-progress-fill"></span></div>' +
      '<header class="haw-hero" style="padding-bottom:1.75rem">' +
        '<nav class="haw-breadcrumbs" aria-label="Breadcrumb"><a href="../../../index.html">Roadmap Hub</a><span>/</span><a href="../index.html">AI &amp; Machine Learning</a><span>/</span><a href="./index.html">How AI Works</a><span>/</span><span aria-current="page">Lesson ' + lesson.number + '</span></nav>' +
        '<p class="haw-eyebrow">Module 02 · How AI Works · Lesson ' + lesson.number + '</p>' +
        '<h1 class="haw-title" style="font-size:clamp(2.2rem,5vw,3.6rem)">' + lesson.title + '</h1>' +
        '<p class="haw-lede">' + lesson.intro + '</p>' +
        '<div class="haw-meta"><span>Beginner</span><span>Estimated study time: ' + lesson.time + '</span><span>Lesson ' + lesson.number + ' of 09</span></div>' +
      '</header>' +
      '<div class="haw-layout"><aside class="haw-toc" aria-label="Table of contents"><details id="haw-toc-details" open><summary>On this page</summary><nav id="haw-toc-links">' + toc + '</nav><div class="haw-reading-progress"><span>Reading progress</span><strong id="haw-progress-label">0%</strong><div class="haw-reading-progress-track"><span id="haw-toc-progress-fill"></span></div></div></details></aside>' +
      '<article id="lesson-content" class="haw-content">' + transformed.html + '</article></div>' +
      '<nav class="haw-pagination" aria-label="Lesson navigation">' + previous + next + '</nav>';

    setupInteractions(headings);
  }

  function setupInteractions(headings) {
    var content = document.getElementById("lesson-content");
    var links = Array.prototype.slice.call(document.querySelectorAll("#lesson-toc-links a, #haw-toc-links a"));
    var elements = headings.map(function (heading) { return document.getElementById(heading.id); }).filter(Boolean);
    var wide = window.matchMedia("(min-width:960px)");
    var tocDetails = document.getElementById("toc-details") || document.getElementById("haw-toc-details");

    function setToc() { tocDetails.open = wide.matches; }
    setToc();
    if (wide.addEventListener) wide.addEventListener("change", setToc);

    function updateProgress() {
      var active = -1;
      var marker = window.scrollY + 180;
      elements.forEach(function (element, elementIndex) { if (element.offsetTop <= marker) active = elementIndex; });
      links.forEach(function (link, linkIndex) {
        link.classList.toggle("is-active", linkIndex === active);
        if (linkIndex === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", updateProgress, {passive:true});
    window.addEventListener("resize", updateProgress);
    updateProgress();

    content.querySelectorAll("pre").forEach(function (pre) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "haw-copy";
      button.textContent = "Copy";
      pre.appendChild(button);
      button.addEventListener("click", function () {
        var code = pre.querySelector("code");
        var text = code ? code.textContent : pre.textContent.replace(button.textContent, "");
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { button.textContent = "Copied"; setTimeout(function () { button.textContent = "Copy"; }, 1400); });
      });
    });
  }

  function renderModule() {
    var allContent = "";
    var headings = [];

    lessons.forEach(function (lesson, index) {
      var prefix = "topic-" + String(index + 1).padStart(2, "0");
      var transformed = addHeadingIds(lesson.content, prefix);
      var temp = document.createElement("div");
      temp.innerHTML = transformed.html;
      temp.querySelectorAll(".haw-table-wrap").forEach(function (element) { element.className = "lesson-table-wrap"; });
      temp.querySelectorAll(".haw-summary").forEach(function (element) { element.className = "lesson-summary"; });
      allContent += '<section id="topic-' + lesson.number + '" aria-labelledby="' + prefix + '-title">' +
        '<p class="lesson-eyebrow" style="margin-top:2.5rem">Topic ' + lesson.number + ' · ' + lesson.time + '</p>' +
        '<h2 id="' + prefix + '-title" class="module-topic-title">' + lesson.title + '</h2>' +
        '<p style="margin:.65rem 0 1.25rem">' + lesson.intro + '</p>' +
        temp.innerHTML +
        '</section>';
      headings.push({id:prefix + "-title", text:lesson.title, level:2});
      if (index < lessons.length - 1) allContent += '<hr>';
    });

    var toc = headings.map(function (heading) {
      return '<a href="#' + heading.id + '" data-level="' + heading.level + '">' + heading.text + '</a>';
    }).join("");

    document.title = "How AI Works | AI & Machine Learning | Roadmap Hub";
    document.getElementById("module-root").innerHTML =
      '<header class="lesson-hero"><nav class="lesson-breadcrumbs" aria-label="Breadcrumb"><a href="../../../index.html">Roadmap Hub</a><span>/</span><a href="../index.html">AI &amp; Machine Learning</a><span>/</span><span aria-current="page">How AI Works</span></nav>' +
      '<p class="lesson-eyebrow">Module 02 · How AI Works</p><h1 class="lesson-title">How AI Works</h1>' +
      '<p style="max-width:690px;color:var(--hub-muted);line-height:1.75">Understand how AI systems use data and models to recognize patterns and produce predictions or responses.</p>' +
      '<div class="lesson-meta"><span>Beginner</span><span>9 connected topics</span><span>No prerequisites</span></div></header>' +
      '<p style="margin:1.5rem 0 0"><a href="../knowledge-test.html?module=how-ai-works" style="display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border:1px solid rgba(198,243,106,.45);border-radius:7px;color:var(--hub-accent);text-decoration:none;font-weight:650">Take the module knowledge test →</a></p>' +
      '<div class="lesson-layout"><aside class="lesson-toc" aria-label="Table of contents"><details id="toc-details" open><summary>On this page</summary><nav id="lesson-toc-links">' + toc + '</nav></details></aside>' +
      '<article id="lesson-content" class="lesson-content">' + allContent + '</article></div>';

    setupInteractions(headings);
  }

  if (document.body.getAttribute("data-module") === "how-ai-works") {
    renderModule();
  } else {
    var index = Number(document.body.getAttribute("data-lesson") || 0);
    renderLesson(index);
  }
}());
