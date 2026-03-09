import { BrowserRouter, Route, Routes } from "react-router-dom";
import GuestRoute from "./guestRoute";
import Login from "../pages/Login";
import DashboardLayout from "../layouts/DashboardLayout";
import Testimonials from "../pages/Testimonials";
import Portfolio from "../pages/Portfolio";
import Blogs from "../pages/Blogs";
import Services from "../pages/Services";
import TestimonialForm from "../module/Testimonial/TestimonialForm";
import PortfolioForm from "../module/Portfolio/PortfolioForm";
import About from "../pages/About";
import AboutForm from "../module/About/AboutForm";
import ServiceForm from "../module/Services/ServicesForm";
import BlogForm from "../module/Blogs/Blogform";
import WeHelp from "../pages/WeHelp";
import Teams from "../pages/Teams";
import Faq from "../pages/Faq";
import FaqForm from "../module/Faq/FaqForm";
import WhyChooseUs from "../pages/WhyChooseUs";
import ProtectedRoute from "./protectedRoute";
import TeamsForm from "../module/Teams/TeamsForm";
import WeHelpForm from "../module/WeHelp/WeHelpForm";
import WhyChooseUsForm from "../module/WhyChooseUs/WhyChooseUsForm";
import ChangePassword from "../pages/ChangePassword";
import ForgotPassword from "../pages/ForgotPassword";
import HeroTextList from "../module/HeroText/HeroTextList";
import HeroTextForm from "../module/HeroText/HeroTextForm";
import Employee from "../module/Employees/EmployeePage";
import EmployeeForm from "../module/Employees/EmployeeForm";

const RouteBase = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/" element={<DashboardLayout />} />
            {/* <Route path="/forgotpassword" element={<ForgotPassword />} /> */}
            {/* <Route path="/resetpassword" element={<ResetPassword />} /> */}
          </Route>

          <Route element={<DashboardLayout />}>
            {/* <Route path="/dashboard" element={<DashboardPage />}></Route> */}
            <Route path="/about" element={<About />}></Route>
            <Route path="/about/add" element={<AboutForm />}></Route>
            <Route path="/about/edit/:id" element={<AboutForm />}></Route>
            <Route path="/testimonial" element={<Testimonials />}></Route>
            <Route
              path="/testimonial/add"
              element={<TestimonialForm />}
            ></Route>
            <Route
              path="/testimonial/edit/:id"
              element={<TestimonialForm />}
            ></Route>
            <Route path="/portfolio" element={<Portfolio />}></Route>
            <Route path="/portfolio/add" element={<PortfolioForm />}></Route>
            <Route
              path="/portfolio/edit/:id"
              element={<PortfolioForm />}
            ></Route>
            <Route path="/blogs" element={<Blogs />}></Route>
            <Route path="/blogs/add" element={<BlogForm />}></Route>
            <Route path="/blogs/edit/:id" element={<BlogForm />}></Route>

            <Route path="/services" element={<Services />}></Route>
            <Route path="/services/add" element={<ServiceForm />}></Route>
            <Route
              path="/services/edit/:id"
              element={<ServiceForm />}
            ></Route>
            {/* <Route path="/profile" element={<Profile />}></Route> */}

            <Route path="/why-choose-us" element={<WhyChooseUs />}></Route>
            <Route
              path="/why-choose-us/add"
              element={<WhyChooseUsForm />}
            ></Route>
            <Route
              path="/why-choose-us/edit/:id"
              element={<WhyChooseUsForm />}
            ></Route>

            <Route path="/hero-text" element={<HeroTextList />}></Route>
            <Route path="/hero-text/add" element={<HeroTextForm />}></Route>
            <Route
              path="/hero-text/edit/:id"
              element={<HeroTextForm />}
            ></Route>

            <Route path="/we-help" element={<WeHelp />}></Route>
            <Route path="/we-help/add" element={<WeHelpForm />}></Route>
            <Route path="/we-help/edit/:id" element={<WeHelpForm />}></Route>

            <Route path="/teams" element={<Teams />}></Route>
            <Route path="/teams/add" element={<TeamsForm />}></Route>
            <Route path="/teams/edit/:id" element={<TeamsForm />}></Route>

            <Route path="/faq" element={<Faq />}></Route>
            <Route path="/faq/add" element={<FaqForm />}></Route>
            <Route path="/faq/edit/:id" element={<FaqForm />}></Route>
            <Route
              path="/change-password"
              element={<ChangePassword />}
            ></Route>
            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            ></Route>
            <Route
              path="/employees"
              element={<Employee />}
            ></Route>
            <Route
              path="/employees/add"
              element={<EmployeeForm />}
            ></Route>
            <Route
              path="/employees/edit/:id"
              element={<EmployeeForm />}
            ></Route>
          </Route>

          {/* <Route element={<ProtectedRoute />}> */}
          {/* pages */}
          {/* <Route path="dashboard" element={<DashboardPage />}>
            <Route path="edit" element={<EditData />} /> */}
          {/* <Route path="" element={<Dashboard />} /> */}
          {/* <Route path="" element={<Testimonial />} />
            <Route path="portfoliotable" element={<Portfolio />}></Route>

            <Route path="servicestable" element={<Services />}></Route>
            <Route path="blogtable" element={<Blog />}></Route>

            <Route path="faqtable" element={<Faq />} />
            <Route path="teamtable" element={<Team />}></Route> */}
          {/* <Route path="add-media" element={<AddMediaDetail />} /> */}
          {/* </Route> */}
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default RouteBase;
