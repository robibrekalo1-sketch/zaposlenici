import React, { useState, useEffect } from "react";
import { Breadcrumb, Layout, Tabs } from "antd";
import type { TabsProps } from "antd";
import "../App.css";

const { Header, Content, Footer } = Layout;

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

function Komponenta2() {
const [tasks, setTasks] = useState<Task[]>(() => {
  const storedTasks = localStorage.getItem("tasks");

  if (storedTasks) {
    return JSON.parse(storedTasks) as Task[];
  }

  return [];
});

const [newTask, setNewTask] = useState("");

const [editingId, setEditingId] = useState<number | null>(null);
const [editingText, setEditingText] = useState("");

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


 const activeTasks = tasks.filter(
    (task) => !task.completed
  );

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Aktivni zadaci",
      children: (
        <ol>
          {activeTasks.map((task) => {
            const originalIndex = tasks.findIndex(
              (t) => t.id === task.id
            );

            return (
              <li key={task.id}>
               
              </li>
            );
          })}
        </ol>
      ),
    },
    {
      key: "2",
      label: "Dovršeni zadaci",
      children: (
        <ol>
          {completedTasks.map((task) => (
            <li key={task.id}>
             
            </li>
          ))}
        </ol>
      ),
    },
  ];

  return (
    <Layout>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="to-do-list">
          <h1>To-Do-List</h1>
        </div>
      </Header>

      <Content style={{ padding: "0 48px" }}>
        <Breadcrumb
          style={{ margin: "16px 0" }}
          items={[
            { title: "Home" },
            { title: "List" },
            { title: "App" },
          ]}
        />
        <Tabs
          defaultActiveKey="1"
          items={items}
        />
      </Content>

      <Footer style={{ textAlign: "center" }}>
        Ant Design 2026 Created by Ant UED
      </Footer>
    </Layout>
  );
}

export default Komponenta2;