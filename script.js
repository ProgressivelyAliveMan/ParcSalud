document.addEventListener('DOMContentLoaded', () => {
    const allQuizzes = {
        modulo1: [
            { question: "¿Cómo define la OMS la salud integral?", options: ["Estado de completo bienestar físico, mental y social.", "Ausencia de enfermedades físicas.", "Balance de ingresos económicos.", "Armonía solo con el medio ambiente."], correctAnswerIndex: 0, explanation: "La OMS la define como un estado de completo bienestar físico, mental y social." },
            { question: "¿Qué es un accidente según el módulo?", options: ["Alteración funcional negativa.", "Suceso provocado por acción violenta y repentina.", "Carga mental excesiva.", "Falta de adaptación al medio."], correctAnswerIndex: 1, explanation: "Es un suceso violento y repentino ocasionado por un agente externo involuntario." },
            { question: "La ergonomía busca la optimización de:", options: ["Humano-Máquina-Ambiente.", "Solo la maquinaria.", "El ingreso económico.", "La velocidad de producción."], correctAnswerIndex: 0, explanation: "Busca optimizar la interacción entre el humano, la máquina y el ambiente." },
            { question: "Etimológicamente, Ergonomía significa:", options: ["Estudio del cuerpo.", "Ciencia del trabajo.", "Leyes de la salud.", "Diseño de oficinas."], correctAnswerIndex: 1, explanation: "Viene de Ergon (trabajo) y Gnomos (Ley)." },
            { question: "Medida para prevenir riesgos por carga física:", options: ["No hacer pausas.", "Respetar límites de peso manipulado.", "Aumentar la velocidad.", "Ignorar el mobiliario."], correctAnswerIndex: 1, explanation: "Incluye respetar pesos y técnicas adecuadas de manejo." },
            { question: "¿Qué es la APS?", options: ["Atención Privada de Salud.", "Asistencia sanitaria esencial y accesible.", "Seguro de vida obligatorio.", "Administración de hospitales."], correctAnswerIndex: 1, explanation: "Es la atención primaria de salud, esencial y puesta al alcance de todos." },
            { question: "Un riesgo ergonómico puede generar:", options: ["Inversiones.", "Trastornos o lesiones.", "Aumento de sueldo.", "Nuevas máquinas."], correctAnswerIndex: 1, explanation: "Son características del ambiente capaces de generar trastornos." },
            { question: "La salud emocional implica:", options: ["Estar feliz siempre.", "Consciencia y manejo de emociones.", "No sentir estrés.", "Evitar a otras personas."], correctAnswerIndex: 1, explanation: "Significa ser consciente de las emociones y saber lidiar con ellas." },
            { question: "La evaluación en APS debe valorar:", options: ["Solo el costo.", "Estructura, proceso y resultados.", "Solo la opinión del médico.", "La ubicación del centro."], correctAnswerIndex: 1, explanation: "Debe valorar capacidad (estructura), práctica (proceso) y producto (resultado)." },
            { question: "Prevención de carga mental incluye:", options: ["Tareas monótonas.", "Participación en decisiones.", "Aislar al trabajador.", "Reducir la luz."], correctAnswerIndex: 1, explanation: "Hacer al trabajador partícipe de las decisiones mejora su salud mental." },
            { question: "La 'individualidad' en salud integral significa:", options: ["Trabajar solo.", "Que cada persona tiene circunstancias únicas.", "No compararse con otros.", "B y C son correctas."], correctAnswerIndex: 3, explanation: "Cada persona crece en circunstancias y condiciones distintas." },
            { question: "La salud integral se logra con balance entre:", options: ["Físico y biológico.", "Físico, emocional, espiritual y social.", "Solo ejercicio y dieta.", "Trabajo y dinero."], correctAnswerIndex: 1, explanation: "Requiere un balance de factores físicos, emocionales, espirituales y sociales." }
        ],
        vaca: [
            { question: "¿Qué simboliza la vaca?", options: ["Éxito.", "Excusas y mediocridad.", "Esfuerzo.", "Riqueza."], correctAnswerIndex: 1, explanation: "Representa pretextos y evasivas que nos atan a la mediocridad." },
            { question: "El enemigo de lo extraordinario es:", options: ["Lo malo.", "Lo bueno.", "El fracaso.", "La muerte."], correctAnswerIndex: 1, explanation: "El conformismo con 'lo bueno' impide alcanzar lo extraordinario." },
            { question: "¿Qué hizo el maestro con la vaca?", options: ["La vendió.", "La mató.", "La curó.", "La regaló."], correctAnswerIndex: 1, explanation: "La mató para darle una lección de éxito al discípulo." },
            { question: "Primer paso para matar la vaca:", options: ["Comprar otra.", "Identificarla y anotar excusas.", "Ignorarla.", "Culpar al jefe."], correctAnswerIndex: 1, explanation: "Identificar las excusas por una semana es el inicio." },
            { question: "Las vacas justificadoras de mediocridad usan:", options: ["'Yo puedo'.", "'Por lo menos...'.", "'Mañana mismo'.", "'Es mi culpa'."], correctAnswerIndex: 1, explanation: "Usan el conformismo para no esforzarse más." },
            { question: "El origen de las vacas suele ser:", options: ["Genético.", "Heredado o por 'sabiduría popular'.", "Inexistente.", "Solo profesional."], correctAnswerIndex: 1, explanation: "Se adoptan por miedos ajenos o creencias sociales." },
            { question: "¿Qué es el autoengaño en este contexto?", options: ["Saber la verdad.", "Creerse las propias excusas.", "Mentir a otros.", "Ser práctico."], correctAnswerIndex: 1, explanation: "Convertir justificaciones en engaños que terminamos creyendo." },
            { question: "La vaca da una falsa sensación de:", options: ["Peligro.", "Seguridad.", "Hambre.", "Libertad."], correctAnswerIndex: 1, explanation: "Daba una falsa seguridad que impedía buscar más." },
            { question: "Tercer paso para matar la vaca:", options: ["Listar pérdidas.", "Listar ganancias.", "Definir patrones.", "Pedir ayuda."], correctAnswerIndex: 0, explanation: "Listar todo lo que has perdido por su culpa." },
            { question: "El miedo al fracaso actúa como:", options: ["Motor.", "Escudo protector.", "Ventaja.", "Meta."], correctAnswerIndex: 1, explanation: "Nace como un escudo para nunca intentar algo nuevo." },
            { question: "La vaca es principalmente:", options: ["Un animal.", "Un factor externo.", "Algo mental.", "Un regalo."], correctAnswerIndex: 2, explanation: "La vaca es mental: la creencia de que no puedes." },
            { question: "¿Qué obliga a la familia a progresar?", options: ["La suerte.", "La muerte de la vaca.", "El gobierno.", "El discípulo."], correctAnswerIndex: 1, explanation: "Al perder lo poco que tenían, despertaron su potencial." }
        ],
        snowpiercer: [
            { question: "¿Qué simboliza el tren?", options: ["El paraíso.", "La estructura de clases.", "Un viaje de placer.", "La libertad."], correctAnswerIndex: 1, explanation: "Es una metáfora de las clases sociales y la opresión." },
            { question: "¿De qué son los bloques de proteína?", options: ["Carne.", "Insectos.", "Algas.", "Frutas."], correctAnswerIndex: 1, explanation: "Hechos de insectos procesados." },
            { question: "Wilford representa el poder:", options: ["Democrático.", "Absoluto y calculador.", "Débil.", "Inexistente."], correctAnswerIndex: 1, explanation: "Poder absoluto que se disfraza de necesidad." },
            { question: "La frase de Mason es:", options: ["'Libertad para todos'.", "'Cada zapato conoce su lugar'.", "'El motor es eterno'.", "'Fuego a la cola'."], correctAnswerIndex: 1, explanation: "Usa este ritual para que acepten su lugar." },
            { question: "Yona tiene la habilidad de:", options: ["Pelear.", "Mirar hacia afuera del sistema.", "Conducir el tren.", "Cocinar."], correctAnswerIndex: 1, explanation: "Es la única que contempla que el mundo exterior sobrevivió." },
            { question: "¿Qué busca Namgoong Minsoo?", options: ["Ser jefe.", "Abrir la puerta al exterior.", "Más droga.", "Matar a Curtis."], correctAnswerIndex: 1, explanation: "Quiere abrir la puerta lateral, no la del frente." },
            { question: "El 'Vagón de la Cola' es para:", options: ["La élite.", "Los oprimidos.", "Los guardias.", "El motor."], correctAnswerIndex: 1, explanation: "Ocupado por los pobres en condiciones miserables." },
            { question: "La teoría de Wilford se basa en:", options: ["Igualdad.", "Equilibrio necesario (Malthusianismo).", "Caos.", "Religión pura."], correctAnswerIndex: 1, explanation: "Absorbe rebeliones para mantener equilibrio." },
            { question: "Curtis busca en su viaje:", options: ["Dinero.", "Liberación de su humanidad.", "Solo venganza.", "Unirse a Wilford."], correctAnswerIndex: 1, explanation: "Anhela la liberación de su humanidad." },
            { question: "Gilliam es el pilar:", options: ["Militar.", "Moral de la rebelión.", "Económico.", "Técnico."], correctAnswerIndex: 1, explanation: "Guía a Curtis con sentido de sacrificio." },
            { question: "El estilo narrativo de la película es:", options: ["Circular.", "Lineal (vagón por vagón).", "Desordenado.", "Un flashback largo."], correctAnswerIndex: 1, explanation: "Avanza linealmente como un videojuego." },
            { question: "¿Quién controla el 'Motor Sagrado'?", options: ["Curtis.", "Wilford.", "Mason.", "Yona."], correctAnswerIndex: 1, explanation: "Wilford controla cada vagón desde la locomotora." }
        ],
        theroad: [
            { question: "¿Qué significa 'Llevar el fuego'?", options: ["Cargar leña.", "Mantener la ética y humanidad.", "Tener fósforos.", "Ser violento."], correctAnswerIndex: 1, explanation: "Representa preservar la bondad en un mundo amoral." },
            { question: "El entorno se caracteriza por:", options: ["Ceniza y frío.", "Calor extremo.", "Inundaciones.", "Selva densa."], correctAnswerIndex: 0, explanation: "Mundo post-apocalíptico cubierto de ceniza y desolación." },
            { question: "La mayor amenaza humana es:", options: ["Zombis.", "El canibalismo.", "Animales salvajes.", "Robots."], correctAnswerIndex: 1, explanation: "Supervivientes que se han vuelto caníbales por desesperación." },
            { question: "¿Qué dolencia tiene el padre?", options: ["Ceguera.", "Tos persistente/Enfermedad terminal.", "Pierna rota.", "Sordera."], correctAnswerIndex: 1, explanation: "Lucha contra una enfermedad mientras protege a su hijo." },
            { question: "El hijo representa la:", options: ["Cura.", "Esperanza e inocencia.", "Venganza.", "Fuerza bruta."], correctAnswerIndex: 1, explanation: "Es el último faro de altruismo en el mundo." },
            { question: "¿Hacia dónde viajan?", options: ["Al norte.", "Al sur (hacia la costa).", "Al este.", "A las montañas."], correctAnswerIndex: 1, explanation: "Buscando temperaturas más cálidas en el sur." },
            { question: "La madre decidió:", options: ["Luchar.", "Rendirse/Suicidarse.", "Huir sola.", "Unirse a los caníbales."], correctAnswerIndex: 1, explanation: "Sucumbió ante la desesperanza y la depresión." },
            { question: "El encuentro con el anciano Ely muestra:", options: ["Violencia.", "La compasión del niño.", "Un robo.", "Un mapa."], correctAnswerIndex: 1, explanation: "El niño insiste en ayudar y alimentar al anciano." },
            { question: "¿Qué llevan para 'emergencias'?", options: ["Un radio.", "Un arma con dos balas.", "Un kit médico.", "Mucho dinero."], correctAnswerIndex: 1, explanation: "Las balas son para un posible suicidio antes de ser capturados." },
            { question: "La 'felicidad simple' se ve cuando:", options: ["Encuentran un tesoro.", "Encuentran una lata de refresco.", "Ven el sol.", "Llegan a una ciudad."], correctAnswerIndex: 1, explanation: "Resalta el valor de lo pequeño en medio de la miseria." },
            { question: "El padre enseña al hijo a:", options: ["Odiar.", "Sobrevivir y mantener valores.", "Ser un líder.", "Cazar animales."], correctAnswerIndex: 1, explanation: "Inculca cómo ser de 'los buenos' en un mundo malo." },
            { question: "Al final, el niño:", options: ["Muere.", "Se queda solo.", "Es acogido por otra familia.", "Encuentra el motor."], correctAnswerIndex: 2, explanation: "Encuentra a otros que también 'llevan el fuego'." }
        ]
    };

    const tabButtons = document.querySelectorAll('.tab-button');
    const quizTabContents = document.querySelectorAll('.quiz-tab-content');
    const resetButtons = document.querySelectorAll('.reset-button');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            quizTabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(button.dataset.tab).classList.add('active');
        });
    });

    function renderQuiz(quizId) {
        const quizArea = document.getElementById(`quiz-area-${quizId}`);
        const quizData = allQuizzes[quizId];
        if (!quizArea || !quizData) return;

        quizArea.innerHTML = '';
        quizData.forEach((qData, questionIndex) => {
            const questionBlock = document.createElement('div');
            questionBlock.classList.add('question-block');

            const questionHeader = document.createElement('div');
            questionHeader.classList.add('question-header');
            
            const questionText = document.createElement('p');
            questionText.innerHTML = `${questionIndex + 1}. ${qData.question}`;
            questionHeader.appendChild(questionText);
            questionBlock.appendChild(questionHeader);

            const optionsContainer = document.createElement('div');
            optionsContainer.classList.add('options-container');

            qData.options.forEach((option, optionIndex) => {
                const label = document.createElement('label');
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `${quizId}-q${questionIndex}`;
                
                const span = document.createElement('span');
                span.innerHTML = option;
                
                label.appendChild(radio);
                label.appendChild(span);
                radio.addEventListener('change', () => handleAnswer(quizId, questionIndex, optionIndex, questionBlock));
                optionsContainer.appendChild(label);
            });
            questionBlock.appendChild(optionsContainer);

            const exp = document.createElement('div');
            exp.classList.add('explanation');
            questionBlock.appendChild(exp);
            quizArea.appendChild(questionBlock);
        });
    }

    function handleAnswer(quizId, qIdx, sIdx, block) {
        const q = allQuizzes[quizId][qIdx];
        const labels = block.querySelectorAll('label');
        const radios = block.querySelectorAll('input');
        const exp = block.querySelector('.explanation');

        radios.forEach(r => r.disabled = true);
        const correct = sIdx === q.correctAnswerIndex;
        
        labels[sIdx].classList.add(correct ? 'correct' : 'incorrect');
        if (!correct) labels[q.correctAnswerIndex].classList.add('correct');
        
        exp.innerHTML = correct ? "<b>¡Correcto!</b>" : `<b>Respuesta:</b> ${q.explanation}`;
        exp.classList.add('visible');
    }

    Object.keys(allQuizzes).forEach(id => renderQuiz(id));
    resetButtons.forEach(btn => btn.addEventListener('click', () => renderQuiz(btn.dataset.quiz)));
});