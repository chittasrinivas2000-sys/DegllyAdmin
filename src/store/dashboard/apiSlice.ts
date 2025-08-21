import { apiSlice } from "../api";

const URLS = {
  about: "about-us",
  portfolio: "portfolios",
  testimonials: "testimonials",
  blog: "blogs",
  services: "services",
  faqs: "faqs",
  teams: "teams",
  whychooseus: "choose-us",
  wehelp: "partners",
  image: "images/avatar-upload",
  category: "services/get/categories",
  hero: "home-details",
};

export const dashboardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder: any) => ({
    imageUpload: builder.mutation({
      query: (avatar: any) => ({
        url: `${URLS.image}`,
        method: "POST",
        body: avatar,
      }),
    }),

    editAbout: builder.mutation({
      query: ({ about, id }: any) => ({
        url: `${URLS.about}/${id}`,
        method: "PATCH",
        body: about,
      }),
      invalidatesTags: [{ type: "About", id: "LIST" }],
    }),
    getAboutById: builder.mutation({
      query: (id: number) => ({
        url: `${URLS.about}/${id}`,
        method: "GET",
      }),
    }),
    deleteAbout: builder.mutation({
      query: (id: number) => ({
        url: `${URLS.about}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "About", id: "LIST" }],
    }),
    addAbout: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.about}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "About", id: "LIST" }],
    }),

    getAbout: builder.query({
      query: ({ page, limit, query }: any) =>
        `${URLS.about}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }${query ? "&name=" + query : ""}`,
      providesTags: () => [{ type: "About", id: "LIST" }],
    }),

    getTestimonial: builder.query({
      query: ({ limit, page }: any) =>
        `${URLS.testimonials}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
      providesTags: () => [{ type: "Testimonial", id: "PARTIAL_LIST" }],
    }),
    getTestimonialById: builder.mutation({
      query: (id: any) => `${URLS.testimonials}/${id}`,
      providesTags: () => [{ type: "Testimonial", id: "PARTIAL_LIST" }],
    }),

    addTestimonial: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.testimonials}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Testimonial", id: "PARTIAL_LIST" }],
    }),

    editTestimonial: builder.mutation({
      query: ({ Testimonial, id }: any) => ({
        url: `${URLS.testimonials}/${id}`,
        method: "PATCH",
        body: Testimonial,
      }),
      invalidatesTags: [{ type: "Testimonial", id: "PARTIAL_LIST" }],
    }),
    deleteTestimonial: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.testimonials}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Testimonial", id: "PARTIAL_LIST" }],
    }),

    getPortfolioList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.portfolio}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Portfolio", id: "LIST" }],
    }),
    getPortfolioById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.portfolio}/${id}`,
        method: "GET",
      }),
    }),
    addPortfolio: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.portfolio}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Portfolio", id: "LIST" }],
    }),
    editPortfolio: builder.mutation({
      query: ({ item, portfolioId }: any) => ({
        url: URLS.portfolio + `/${portfolioId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "Portfolio", id: "LIST" }],
    }),
    deletePortfolio: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.portfolio}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Portfolio", id: "LIST" }],
    }),

    getBlogList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.blog}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Blog", id: "LIST" }],
    }),
    getBlogById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.blog}/${id}`,
        method: "GET",
      }),
    }),
    addBlog: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.blog}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),
    editBlog: builder.mutation({
      query: ({ item, blogId }: any) => ({
        url: URLS.blog + `/${blogId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),
    deleteBlog: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.blog}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),

    getServicesList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.services}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Services", id: "LIST" }],
    }),
    getServicesById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.services}/${id}`,
        method: "GET",
      }),
    }),
    addServices: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.services}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Services", id: "LIST" }],
    }),
    editServices: builder.mutation({
      query: ({ item, serviceId }: any) => ({
        url: URLS.services + `/${serviceId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "Services", id: "LIST" }],
    }),
    deleteServices: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.services}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Services", id: "LIST" }],
    }),
    getServicesCategories: builder.query({
      query: () => ({
        url: `${URLS.category}`,
        method: "GET",
      }),
    }),

    getFaqsList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.faqs}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Faqs", id: "LIST" }],
    }),
    getFaqsById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.faqs}/${id}`,
        method: "GET",
      }),
    }),
    addFaqs: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.faqs}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Faqs", id: "LIST" }],
    }),
    editFaqs: builder.mutation({
      query: ({ item, faqId }: any) => ({
        url: URLS.faqs + `/${faqId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "Faqs", id: "LIST" }],
    }),
    deleteFaqs: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.faqs}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Faqs", id: "LIST" }],
    }),

    getTeamsList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.teams}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Teams", id: "LIST" }],
    }),
    getTeamsById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.teams}/${id}`,
        method: "GET",
      }),
    }),
    addTeams: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.teams}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "Teams", id: "LIST" }],
    }),
    editTeams: builder.mutation({
      query: ({ item, teamId }: any) => ({
        url: URLS.teams + `/${teamId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "Teams", id: "LIST" }],
    }),
    deleteTeams: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.teams}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Teams", id: "LIST" }],
    }),

    getWeHelpList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.wehelp}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "WeHelp", id: "LIST" }],
    }),
    getWeHelpById: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.wehelp}/${id}`,
        method: "GET",
      }),
    }),
    addWeHelp: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.wehelp}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "WeHelp", id: "LIST" }],
    }),
    editWeHelp: builder.mutation({
      query: ({ item, partnerId }: any) => ({
        url: URLS.wehelp + `/${partnerId}`,
        method: "PATCH",
        body: item,
      }),
      invalidatesTags: [{ type: "WeHelp", id: "LIST" }],
    }),
    deleteWeHelp: builder.mutation({
      query: (id: any) => ({
        url: `${URLS.wehelp}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "WeHelp", id: "LIST" }],
    }),

    getWhyChooseUsList: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.whychooseus}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "WhyChooseUS", id: "LIST" }],
    }),
    addWhyChooseUs: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.whychooseus}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "WhyChooseUS", id: "LIST" }],
    }),

    getHeroText: builder.query({
      query: ({ page, limit }: any) => ({
        url: `${URLS.hero}${page ? "?page=" + page : ""}${
          limit ? "&limit=" + limit : ""
        }`,
        method: "GET",
      }),
      providesTags: () => [{ type: "HeroText", id: "LIST" }],
    }),
    addHeroText: builder.mutation({
      query: (body: any) => ({
        url: `${URLS.hero}`,
        method: "POST",
        body: body,
      }),
      invalidatesTags: [{ type: "HeroText", id: "LIST" }],
    }),
  }),
});

export const {
  useImageUploadMutation,
  // About
  useGetAboutQuery,
  useEditAboutMutation,
  useAddAboutMutation,
  useGetAboutByIdMutation,
  useDeleteAboutMutation,
  //testimonial
  useGetTestimonialQuery,
  useAddTestimonialMutation,
  useGetTestimonialByIdMutation,
  useEditTestimonialMutation,
  useDeleteTestimonialMutation,
  //portfolio
  useGetPortfolioListQuery,
  useGetPortfolioByIdMutation,
  useAddPortfolioMutation,
  useEditPortfolioMutation,
  useDeletePortfolioMutation,
  //blog
  useGetBlogListQuery,
  useGetBlogByIdMutation,
  useAddBlogMutation,
  useEditBlogMutation,
  useDeleteBlogMutation,
  //services
  useGetServicesListQuery,
  useGetServicesByIdMutation,
  useAddServicesMutation,
  useEditServicesMutation,
  useDeleteServicesMutation,
  useGetServicesCategoriesQuery,
  //faqs
  useGetFaqsListQuery,
  useGetFaqsByIdMutation,
  useAddFaqsMutation,
  useEditFaqsMutation,
  useDeleteFaqsMutation,
  //teams
  useGetTeamsListQuery,
  useGetTeamsByIdMutation,
  useAddTeamsMutation,
  useEditTeamsMutation,
  useDeleteTeamsMutation,
  //we help
  useGetWeHelpListQuery,
  useGetWeHelpByIdMutation,
  useAddWeHelpMutation,
  useDeleteWeHelpMutation,
  useEditWeHelpMutation,
  //why choose us
  useGetWhyChooseUsListQuery,
  useAddWhyChooseUsMutation,
  //hero text
  useGetHeroTextQuery,
  useAddHeroTextMutation,
} = dashboardApiSlice;
