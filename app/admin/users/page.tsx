// import { DataTable } from "@/components/admin/data-table"
import { columns } from "./columns"

const data = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Editor" },
]

export default function UsersPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Users</h1>
      {/* <DataTable columns={columns} data={data} /> */}
    </div>
  )
}

