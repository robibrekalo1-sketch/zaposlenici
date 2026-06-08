import { useState } from "react";
import { Button, Card, Input, Layout, Typography, message } from "antd";
import { useNavigate } from "react-router";
import { loadTasks, saveTasks } from "./taskStorage";
import type { Task } from "./taskStorage";

const { Content } = Layout;
const { Title } = Typography;
const { TextArea } = Input;

function AddTask() {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [description, setDescription] = useState("");

  function addTask() {
    if (text.trim() === "") {
      message.error("Upiši naziv zadatka.");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      text: text.trim(),
      description: description.trim(),
      completed: false,
    };

    const existingTasks = loadTasks();
    const updatedTasks = [...existingTasks, newTask];

    saveTasks(updatedTasks);

    message.success("Zadatak je dodan.");
    navigate("/");
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content
        style={{
          padding: "40px",
          maxWidth: "700px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <Card>
          <Title level={2}>Dodaj zadatak</Title>

          <div style={{ marginBottom: "16px" }}>
            <label>Naziv zadatka</label>

            <Input
              placeholder="Upiši zadatak..."
              value={text}
              onChange={(event) => setText(event.target.value)}
              style={{ marginTop: "8px" }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Opis zadatka</label>

            <TextArea
              rows={4}
              placeholder="Upiši opis zadatka..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              style={{ marginTop: "8px" }}
            />
          </div>

          <Button
            type="primary"
            onClick={addTask}
            style={{ marginRight: "8px" }}
          >
            Dodaj zadatak
          </Button>

          <Button onClick={() => navigate("/")}>
            Odustani
          </Button>
        </Card>
      </Content>
    </Layout>
  );
}

export default AddTask;