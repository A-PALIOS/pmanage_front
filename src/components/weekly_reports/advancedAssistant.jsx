import { ChatGroq } from "@langchain/groq"
import { HumanMessage,SystemMessage } from "@langchain/core/messages";
import axios from "axios";
import apiBaseUrl from "../../api_config";
import { useState,useEffect } from "react";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";


const apiKey=import.meta.env.VITE_GROQ_API_KEY

export default function AdvancedAssistant() {
    // const [response, setResponse] = useState("");
  
    // useEffect(() => {
    //   async function fetchData() {
    //     const model = new ChatGroq({
    //       model: "llama-3.3-70b-versatile",
    //       temperature: 0,
    //       apiKey: apiKey,
    //     });
        
    //     const res = await model.invoke("Why do parrots have colorful feathers?");
    //     setResponse(res.content);
    //   }
  
    //   fetchData();
    // }, []); // runs once on component mount
  
    // return (
    //   <div className="flex flex-wrap">
    //     <h1>Hello world</h1>
    //     <textarea value={response} readOnly />
    //   </div>
    // );
    const [userInput,setUserInput]=useState('')
    const [isFocused, setIsFocused] = useState(false);
    const [loading, setLoading] = useState(false);


    ///ai setting
    const [messages, setMessages] = useState([
      {
        role: "system",
        content:
          "You are a helpful assistant for the project management / timesheet system. " +
          "Answer concisely. You remember previous messages within this chat.",
      },
    ]);

    const handleSend = async()=>{
        const text = userInput.trim();
        if (!text || loading ) return;

        //ADD NEW MESSAGE TO ARRAY
        const newMessages = [...messages,{role:"user",content:text}];
        setMessages(newMessages);
        setUserInput("");
        setLoading(true);

        try {
          const response = axios.post(`${apiBaseUrl}/assistant`,{
            messages:newMessages,
          });

          const reply = (await response).data.reply || ""

          setMessages((prev)=>[
            ...prev,
            {role:"assistant",content:reply}
          ]);
          
        } catch (error) {
          console.log(error)
          setMessages((prev)=>[
            ...prev,
            {
              role:"assistant",
              content:"Something Went wrong. Please try again"
            },
          ]);

        } finally {
          setLoading(false);
        }
    }




    return (
      <>
        <div className="flex-inline gap-3 " style={{ paddingBottom: 10 }}>
          {/* OTHER CHAT MESSAGES */}
          {/* <div className="p-inputgroup flex-1" >
          <span className="p-inputgroup-addon">
            <InputIcon style={{color:'var(--primary-color)'}}  className=" pi pi-microchip-ai"></InputIcon>
          </span>
          <InputTextarea readOnly value="default" placeholder="Keyword" autoResize 
            style={{
                background: "var(--surface-ground)",
                border: "none",
                boxShadow: "none", 
                outline: "none", 
                color: "#fff",
              }}
          />
        </div> */}
          {/* <div className="flex flex-column gap-2" style={{ paddingBottom: 10 }}>
            {messages
              .filter((m) => m.role !== "system")
              .map((m, idx) => (
                <div
                  key={idx}
                  className={m.role === "user" ? "text-right" : "text-left"}
                >
                  <small>{m.role}</small>
                  <div>{m.content}</div>
                </div>
              ))}
          </div> */}
          {/* <div className="p-inputgroup flex-1">
            <span className="p-inputgroup-addon">
              <InputIcon
                style={{ color: "var(--primary-color)" }}
                className="pi pi-microchip-ai"
              ></InputIcon>
            </span>

            <InputTextarea
              readOnly
              autoResize
              value={messages
                .filter((m) => m.role !== "system")
                .map(
                  (m) =>
                    `${m.role === "user" ? "You" : "Assistant"}: ${m.content}`
                )
                .join("\n\n")}
              style={{
                background: "var(--surface-ground)",
                border: "none",
                boxShadow: "none",
                outline: "none",
                color: "#fff",
              }}
            />
          </div> */}

          {messages
            .filter((m) => m.role !== "system")
            .map((m, idx) => {
              const isUser = m.role === "user";

              return (
                <div
                  key={idx}
                  className="p-inputgroup flex-1"
                  style={{ marginBottom: "0.5rem" }}
                >
                  {!isUser && (
                    <>
                      <span className="p-inputgroup-addon">
                        <InputIcon
                          style={{ color: "var(--primary-color)" }}
                          className="pi pi-microchip-ai"
                        />
                      </span>
                      <InputTextarea
                        readOnly
                        autoResize
                        value={m.content}
                        style={{
                          background: "var(--surface-ground)",
                          border: "1px solid #424b57",
                          borderRadius:"0px 6px 6px 0px",
                          boxShadow: "none",
                          outline: "none",
                          color: "#fff",
                        }}
                      />
                    </>
                  )}

                  {isUser && (
                    <>
                      <InputTextarea
                        readOnly
                        autoResize
                        value={m.content}
                        style={{
                          background: "var(--surface-ground)",
                          border: "1px solid #424b57",
                          borderRadius:"6px 0px 0px 6px",
                          boxShadow: "none",
                          outline: "none",
                          color: "#fff",
                          textAlign: "right",
                        }}
                      />
                      <span className="p-inputgroup-addon">
                        <InputIcon
                          style={{ color: "var(--primary-color)" }}
                          className="pi pi-user"
                        />
                      </span>
                    </>
                  )}
                </div>
              );
            })}
        </div>

        {/*CHAT SEND MESSAGE*/}
        <div
          style={{
            background: "var(--surface-ground)",
            borderRadius: "8px",
            padding: "8px",
            border: isFocused
              ? "1px solid var(--primary-color)"
              : "1px solid transparent", 
            transition: "border 0.2s ease",
          }}
        >
          <div>
            <InputTextarea
              autoResize
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type a message"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="w-full text-white"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              style={{
                background: "var(--surface-ground)",
                border: "none",
                boxShadow: "none",
                outline: "none",
                color: "#fff",
              }}
            />
          </div>
          <div className="flex justify-content-end mt-1">
            <Button
              icon="pi pi-send"
              className="p-button-rounded p-button-text"
              onClick={handleSend}
              disabled={loading}
            />
          </div>
        </div>
      </>
    );

  }