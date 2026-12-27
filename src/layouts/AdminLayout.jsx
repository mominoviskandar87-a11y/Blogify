import React from 'react'
import { Outlet } from 'react-router-dom'

function AdminLayout() {
  return (
    <>

    <div>
        <div>sidebar</div>
        <main>
            <Outlet/>
        </main>
    </div>


    </>
  )
}

export default AdminLayout