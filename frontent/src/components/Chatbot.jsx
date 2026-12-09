import { useState } from "react";
import axios from "axios";
import { Button } from "./ui/button";

function Chatbot(){
    const [question,setQuestion]=useState("");
    const [answer,setAnswer]=useState("");
    const [loading,setLoading]=useState(false);

    //send question to Gemini
    const handleSend = async () => {

        if(!question.trim()){
            alert("Please enter a question");
            return;
        }
        setLoading(true);

        try{
            const response = await axios.post(
                "http://localhost:5000/api/ai/ask",
                {
                    question: question
                },
                {withCredentials:true}//for deployment
            );
            setAnswer(response.data.answer);
            setQuestion("");
            setLoading(false);

        }catch(error){
            console.log("Error:",error);
            alert("Unable to get AI response");
            setLoading(false);
        }
    };

    return(
        <div>
            <h1 className="font-semibold">
                AI ChatBot
            </h1>

            <input
                type="text"
                name="question"
                placeholder="Ask me anything..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
            />

            <Button onClick={handleSend} disabled={loading}>
                {loading ? "Sending..." : "Send"}
            </Button>

            {loading && <p>AI is thinking...</p>}

            {answer && (
                <div>
                    <h3>AI Response:</h3>
                    <p>{answer}</p>
                </div>
            )}
        </div>
    );

};

export default Chatbot