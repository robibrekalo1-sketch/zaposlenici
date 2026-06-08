import { useState } from "react";
import { Button, Card, Empty, Input, Layout, Typography, message } from "antd";
import { useNavigate, useParams } from "react-router";
import { loadTasks, saveTasks } from "./taskStorage";

const { Content } = Layout;
const { Title } = Typography;
const { TextArea } = Input;

function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const taskId = Number(id);

  const existingTask = loadTasks().find(
    (task) => task.id === taskId
  );

  const [text, setText] = useState(existingTask?.text ?? "");
  const [description, setDescription] = useState(
    existingTask?.description ?? ""
  );

  function saveChanges() {
    if (text.trim() === "") {
      message.error("Naziv zadatka ne može biti prazan.");
      return;
    }

    const tasks = loadTasks();

    const updatedTasks = tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            text: text.trim(),
            description: description.trim(),
          }
        : task
    );

    saveTasks(updatedTasks);

    message.success("Promjene su spremljene.");
    navigate("/");
  }

  if (!existingTask) {
    return (
      <Layout style={{ minHeight: "100vh" }}>
        <Content style={{ padding: "40px" }}>
          <Card>
            <Empty description="Zadatak nije pronađen" />

            <Button
              type="primary"
              onClick={() => navigate("/")}
              style={{ display: "block", margin: "20px auto 0" }}
            >
              Povratak na početnu
            </Button>
          </Card>
        </Content>
      </Layout>
    );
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
          <Title level={2}>Uredi zadatak</Title>

          <div style={{ marginBottom: "16px" }}>
            <label>Naziv zadatka</label>

            <Input
              value={text}
              onChange={(event) => setText(event.target.value)}
              style={{ marginTop: "8px" }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Opis zadatka</label>

            <TextArea
              rows={4}
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              style={{ marginTop: "8px" }}
            />
          </div>

          <Button
            type="primary"
            onClick={saveChanges}
            style={{ marginRight: "8px" }}
          >
            Spremi promjene
          </Button>

          <Button onClick={() => navigate("/")}>
            Odustani
          </Button>
        </Card>
      </Content>
    </Layout>
  );
}

export default EditTask;