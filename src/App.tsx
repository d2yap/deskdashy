import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
function App() {
  //const [count, setCount] = useState(0);
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // invoke from backend -> main.rs
    setGreetMsg(await invoke<string>("greet", { name }));
  }
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{greetMsg}</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>

      <Field>
        <FieldLabel htmlFor="input-greet">Name</FieldLabel>
        <Input
          onChange={(e) => setName(e.currentTarget.value)}
          id="input-greet"
          type="text"
          placeholder="Enter your name..."
        />
        <FieldDescription>You will be greeted.</FieldDescription>
      </Field>
      <Button onClick={greet}>Click me</Button>
    </>
  );
}

export default App;
