import RootLayout from "../../layouts/RootLayout";
import RootHome from "../../pages/RootPages/RootHome";
import About from "../../pages/RootPages/About";
import PATHS from "../../constants/paths";

const rootRoutes = [
  {
    path: PATHS.ROOT.INDEX,
    Component: RootLayout,
    children: [
      { index: true, Component: RootHome },
      { path: PATHS.ROOT.ABOUT, Component: About },
    ],
  },
];

export default rootRoutes;


{
  // PATHS.ROOT.INDEX
  path: PATHS["ROOT"]["INDEX"],
    Component: RootLayout,
      children: [
        // 중첩할 자식 경로 객체를 정의하는 배열
        {
          index: true, // index: true -> 부모 경로의 기본(root) 경로
          // 완성되는 path : "/" (부모 경로와 동일)
          Component: Home,
        },
        {
          path: PATHS.ROOT.ABOUT,
          Component: About,
        },
        {
          path: PATHS.ROOT.POSTS,
          Component: PostList,
        },
        {
          path: PATHS.ROOT.POST_DETAIL,
          Component: PostDetail,
        },
        {
          // path 속성 X
          Component: ProtectedLayout,
          // 보호할 경로와 컴포넌트 정의
          children: [
            {
              path: PATHS.ROOT.PROFILE,
              Component: Profile,
            },
          ],
        },
      ],
}