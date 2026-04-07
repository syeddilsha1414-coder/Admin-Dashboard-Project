import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");

  const users = [
    { name: "John", email: "john@test.com", role: "Admin" },
    { name: "Sarah", email: "sarah@test.com", role: "User" },
    { name: "Mike", email: "mike@test.com", role: "Editor" },
    { name: "David", email: "david@test.com", role: "User" }
  ];

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const data = [
    { name: "Jan", users: 30 },
    { name: "Feb", users: 45 },
    { name: "Mar", users: 60 },
    { name: "Apr", users: 40 },
    { name: "May", users: 80 },
    { name: "Jun", users: 95 }
  ];

  if (!loggedIn) {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginBox}>
          <h2>Admin Login</h2>
          <input placeholder="Email" style={styles.input} />
          <input placeholder="Password" type="password" style={styles.input} />
          <button style={styles.button} onClick={() => setLoggedIn(true)}>
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboard}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>Admin</h2>

        <div style={styles.menu} onClick={()=>setPage("dashboard")}>
          Dashboard
        </div>

        <div style={styles.menu} onClick={()=>setPage("users")}>
          Users
        </div>

        <div style={styles.menu} onClick={()=>setPage("analytics")}>
          Analytics
        </div>

        <button style={styles.logout} onClick={()=>setLoggedIn(false)}>
          Logout
        </button>
      </div>

      {/* Content */}
      <div style={styles.content}>

        {page === "dashboard" && (
          <>
            <h1>Dashboard</h1>

            <div style={styles.cards}>
              <div style={styles.card}>
                <h3>Users</h3>
                <p>120</p>
              </div>

              <div style={styles.card}>
                <h3>Revenue</h3>
                <p>$5400</p>
              </div>

              <div style={styles.card}>
                <h3>Orders</h3>
                <p>320</p>
              </div>
            </div>
          </>
        )}

        {page === "users" && (
          <>
            <h1>Users</h1>

            <input
              placeholder="Search user..."
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              style={styles.search}
            />

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Role</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user,index)=>(
                  <tr key={index}>
                    <td style={styles.td}>{user.name}</td>
                    <td style={styles.td}>{user.email}</td>
                    <td style={styles.td}>{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {page === "analytics" && (
          <>
            <h1>Analytics</h1>

            <div style={styles.chartBox}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

const styles = {
  loginContainer:{
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"#0f172a"
  },

  loginBox:{
    background:"white",
    padding:"30px",
    borderRadius:"10px",
    width:"260px",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  },

  input:{
    padding:"10px",
    border:"1px solid #ddd"
  },

  button:{
    padding:"10px",
    background:"#2563eb",
    color:"white",
    border:"none",
    cursor:"pointer"
  },

  dashboard:{
    display:"flex",
    height:"100vh"
  },

  sidebar:{
    width:"220px",
    background:"#1e293b",
    color:"white",
    padding:"20px",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  },

  menu:{
    cursor:"pointer",
    padding:"8px"
  },

  logout:{
    marginTop:"auto",
    padding:"10px",
    background:"#ef4444",
    color:"white",
    border:"none",
    cursor:"pointer"
  },

  content:{
    flex:1,
    padding:"20px",
    background:"#f1f5f9"
  },

  cards:{
    display:"flex",
    gap:"20px",
    marginTop:"20px"
  },

  card:{
    background:"white",
    padding:"20px",
    borderRadius:"8px",
    boxShadow:"0 0 10px rgba(0,0,0,0.05)"
  },

  search:{
    padding:"10px",
    marginTop:"10px",
    marginBottom:"10px"
  },

  table:{
    width:"100%",
    background:"white",
    borderCollapse:"collapse"
  },

  th:{
    textAlign:"left",
    padding:"12px",
    borderBottom:"1px solid #ddd"
  },

  td:{
    padding:"12px",
    borderBottom:"1px solid #eee"
  },

  chartBox:{
    background:"white",
    padding:"20px",
    marginTop:"20px"
  }
};