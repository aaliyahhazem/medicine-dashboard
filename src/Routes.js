import App from "./App";
import Home from "./Pages/Home/Home";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import NotFound from "./Shared/NotFound";
import MedicineDetails from "./Pages/Medicines/MedicineDetails";
import Manage from "./Pages/Manage/Manage";
import AddMedicine from "./Pages/Manage/ManageMedicines/AddMedicine";
import UpdateMedicine from "./Pages/Manage/ManageMedicines/UpdateMedicine";
import AddCategory from "./Pages/Manage/ManageCategories/AddCategory";
import UpdateCategory from "./Pages/Manage/ManageCategories/UpdateCategory";
import AddPatient from "./Pages/Manage/ManagePatients/AddPatient";
import UpdatePatient from "./Pages/Manage/ManagePatients/UpdatePatient";
import RequestMedicine from "./Pages/Medicines/RequestMedicine";
import { createBrowserRouter } from "react-router-dom";
import Delete from "./Pages/Manage/Delete";

export const Routes = createBrowserRouter([

  {
    path: "",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/medicine-list",
        element: <Home />
      },
      {
        path: "/medicine/:id",
        element: <MedicineDetails />
      },
      {
        path: "/request-medicine",
        element: <RequestMedicine />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/manage",
        children: [
          {
            path: "",
            element: <Manage />
          },
          {
            path: "add-medicine",
            element: <AddMedicine />,
          },
          {
            path: ":medicine-id",
            element: <UpdateMedicine />,
          },
          {
            path: ":delete",
            element: <Delete />,
          },
        ],
      },
      {
        path: "/manage",
        children: [
          {
            path: "",
            element: <Manage />
          },
          {
            path: "add-category",
            element: <AddCategory />,
          },
          {
            path: ":category-id",
            element: <UpdateCategory />,
          },
          {
            path: ":delete",
            element: <Delete />,
          },
        ],
      },
      {
        path: "/manage",
        children: [
          {
            path: "",
            element: <Manage />
          },
          {
            path: "add-user",
            element: <AddPatient />,
          },
          {
            path: ":user-id",
            element: <UpdatePatient />,
          },
          {
            path: ":delete",
            element: <Delete />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  }
]);