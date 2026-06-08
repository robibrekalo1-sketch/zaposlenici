import { useEffect, useState } from "react";
import { Button, Breadcrumb, Layout, Tabs, Empty } from "antd";
import type { TabsProps } from "antd";
import { useNavigate } from "react-router";
import { loadTasks, saveTasks } from "../taskStorage";
import type { Task } from "../taskStorage";
import "../App.css";

const { Header, Content, Footer } = Layout;

function ToDoList() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function deleteTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function moveupTask(index: number) {
    if (index > 0) {
      const updatedTasks = [...tasks];

      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];

      setTasks(updatedTasks);
    }
  }

  function movedownTask(index: number) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];

      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];

      setTasks(updatedTasks);
    }
  }

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  function renderTaskList(taskList: Task[], showMoveButtons: boolean) {
    if (taskList.length === 0) {
      return <Empty description="Nema zadataka" />;
    }

    return (
      <ol>
        {taskList.map((task) => {
          const originalIndex = tasks.findIndex(
            (currentTask) => currentTask.id === task.id
          );

          return (
            <li
              key={task.id}
              style={{
                marginBottom: "16px",
                padding: "12px",
                border: "1px solid #d9d9d9",
                borderRadius: "6px",
              }}
            >
              <div style={{ marginBottom: "8px" }}>
                <strong>{task.text}</strong>
              </div>

              <div style={{ marginBottom: "12px" }}>
                {task.description || "Nema opisa"}
              </div>

              <Button
                type="primary"
                onClick={() => navigate(`/uredi/${task.id}`)}
                style={{ marginRight: "8px" }}
              >
                Uredi
              </Button>

              <Button
                danger
                onClick={() => deleteTask(task.id)}
                style={{ marginRight: "8px" }}
              >
                Izbriši
              </Button>

              {showMoveButtons && (
                <>
                  <Button
                    onClick={() => moveupTask(originalIndex)}
                    style={{ marginRight: "8px" }}
                  >
                    🔼
                  </Button>

                  <Button
                    onClick={() => movedownTask(originalIndex)}
                    style={{ marginRight: "8px" }}
                  >
                    🔽
                  </Button>
                </>
              )}

              <label style={{ marginLeft: "8px" }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />{" "}
                {task.completed ? "Dovršen" : "Aktivan"}
              </label>
            </li>
          );
        })}
      </ol>
    );
  }

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: `Aktivni zadaci (${activeTasks.length})`,
      children: renderTaskList(activeTasks, true),
    },
    {
      key: "2",
      label: `Dovršeni zadaci (${completedTasks.length})`,
      children: renderTaskList(completedTasks, false),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "white", margin: 0 }}>
          To-Do-List
        </h1>
      </Header>

      <Content style={{ padding: "0 48px" }}>
        <Breadcrumb
          style={{ margin: "16px 0" }}
          items={[{ title: "Početna" }, { title: "Zadaci" }]}
        />

        <div style={{ marginBottom: "20px" }}>
          <Button
            type="primary"
            onClick={() => navigate("/dodaj")}
          >
            Dodaj novi zadatak
          </Button>
        </div>

        <Tabs
          defaultActiveKey="1"
          items={items}
        />
      </Content>

      <Footer style={{ textAlign: "center" }}>
        To-Do aplikacija ©2026
      </Footer>
    </Layout>
  );
}

export default ToDoList;