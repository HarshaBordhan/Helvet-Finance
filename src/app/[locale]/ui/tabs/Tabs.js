import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import "react-tabs/style/react-tabs.css";
import { useEffect, useState } from "react";
import {
  Calendrier,
  Dashboard,
  MesContrats,
  MesDocuments,
  Transactions,
} from "../icons/Logos";

export default function TabContent() {
  const [tabIndex, setTabIndex] = useState(0);

  useEffect(() => {
    const tabs = document.querySelectorAll(".tab_link");
    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        tabs.forEach((tab) => {
          tab.classList.remove("active");
        });
        tab.classList.add("active");
      });
    });
  }, []);

  const changeTab = (index) => {
    return (index = index + 1) % 5;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTabIndex(changeTab(tabIndex));
    }, 6000);
    return () => clearInterval(interval);
  }, [tabIndex]);

  return (
    <Tabs
      className="tabs w-full h-full flex justify-start items-stretch"
      focusTabOnClick={false}
      selectedTabClassName="active"
      selectedIndex={tabIndex}
      onSelect={(index) => setTabIndex(index)}
    >
      <TabList className="menu flex flex-col justify-start items-stretch w-2/5 h-full px-4 pt-14 pb-6 bg-[#f7f7f7] list-non md:hidden">
        <Tab className="tab_link">
          <span className="w-6 h-6">
            <Dashboard
              currentColor={
                tabIndex === 0 ? "var(--color-white)" : "var(--color-dark)"
              }
            />
          </span>
          <span>Dashboard</span>
        </Tab>
        <Tab className="tab_link">
          <span className="w-6 h-6">
            <MesContrats
              currentColor={
                tabIndex === 1 ? "var(--color-white)" : "var(--color-dark)"
              }
            />
          </span>
          <span>Mes contrats</span>
        </Tab>
        <Tab className="tab_link">
          <span className="w-6 h-6">
            <Transactions
              currentColor={
                tabIndex === 2 ? "var(--color-white)" : "var(--color-dark)"
              }
            />
          </span>
          <span>Transactions</span>
        </Tab>
        <Tab className="tab_link">
          <span className="w-6 h-6">
            <MesDocuments
              currentColor={
                tabIndex === 3 ? "var(--color-white)" : "var(--color-dark)"
              }
            />
          </span>
          <span>Mes documents</span>
        </Tab>
        <Tab className="tab_link">
          <span className="w-6 h-6">
            <Calendrier
              currentColor={
                tabIndex === 4 ? "var(--color-white)" : "var(--color-dark)"
              }
            />
          </span>
          <span>Calendrier</span>
        </Tab>
      </TabList>

      <div className="content w-3/5 px-6 py-10 border-l border-[rgba(255,255,255,0.12)] md:w-full sm:py-12">
        <TabPanel className="panel">
          {/* <h2>Any content 1</h2> */}
          <div className="flex flex-col justify-center items-center h-full pt-[110.08%] bg-[url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655cee8ef6ccebc20eefa022_dashboard-img.webp')] bg-no-repeat bg-cover"></div>
        </TabPanel>
        <TabPanel className="panel">
          {/* <h2>Any content 2</h2> */}
          <div className="flex flex-col justify-center items-center h-full pt-[110.08%] bg-[url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655459081e69ea25eec68563_Frame%20427319505.webp')] bg-no-repeat bg-cover"></div>
        </TabPanel>
        <TabPanel className="panel">
          {/* <h2>Any content 3</h2> */}
          <div className="flex flex-col justify-center items-center h-full pt-[110.08%] bg-[url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/65545908af7764a6a6ef5b6e_Frame%20427319502.webp')] bg-no-repeat bg-cover"></div>
        </TabPanel>
        <TabPanel className="panel">
          {/* <h2>Any content 4</h2> */}
          <div className="flex flex-col justify-center items-center h-full pt-[110.08%] bg-[url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655459093298ae9883fea233_Frame%20427319500.webp')] bg-no-repeat bg-cover"></div>
        </TabPanel>
        <TabPanel className="panel">
          {/* <h2>Any content 5</h2> */}
          <div className="flex flex-col justify-center items-center h-full pt-[110.08%] bg-[url('https://uploads-ssl.webflow.com/64f7201fdc7dbb34e5891755/655459085298d065f31f9d48_Frame%20427319514.webp')] bg-no-repeat bg-cover"></div>
        </TabPanel>
      </div>
    </Tabs>
  );
}
