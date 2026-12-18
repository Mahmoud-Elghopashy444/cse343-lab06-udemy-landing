import { useState } from "react";
import { skillTabs } from "../data.js";
import CourseCard from "./CourseCard.jsx";

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTopic, setActiveTopic] = useState(0);
  const tab = skillTabs[activeTab];

  function selectTab(index) {
    setActiveTab(index);
    setActiveTopic(0);
  }

  return (
    <section className="skills">
      <h2>All the skills you need in one place</h2>
      <p className="subtitle">
        From critical skills to technical topics, our courses support your professional development.
      </p>

      <div className="tabs">
        {skillTabs.map((t, i) => (
          <button
            key={t.name}
            className={i === activeTab ? "tab active" : "tab"}
            onClick={() => selectTab(i)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="tab-panel">
        <div className="topics">
          {tab.topics.map((topic, i) => (
            <button
              key={topic.name}
              className={i === activeTopic ? "topic active" : "topic"}
              onClick={() => setActiveTopic(i)}
            >
              <strong>{topic.name}</strong>
              <span>{topic.learners} learners</span>
            </button>
          ))}
        </div>

        <div className="course-row">
          {tab.courses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>

        <a href="#" className="show-all">
          Show all {tab.name} courses →
        </a>
      </div>
    </section>
  );
}
