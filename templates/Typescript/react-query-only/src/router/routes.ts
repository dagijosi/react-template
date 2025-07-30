import Home from '../pages/Home';

export type AppRoute =
  | {
      path: string;
      Component: React.ComponentType<any>;
      children?: AppRoute[];
      index?: false;
    }
  | {
      index: true;
      Component: React.ComponentType<any>;
      children?: AppRoute[];
      path?: undefined;
    };

const routes: AppRoute[] = [
  { path: '/', Component: Home },
  // Add more routes here as needed
  // {
  //   Component: RequireAuth,
  //   children: [
  //     {
  //       Component: AuthLayout,
  //       children: [
  //         {
  //           path: '/supplier',
  //           Component: SupplierLayout,
  //           children: [
  //             {
  //               index: true,
  //               Component: SupplierList,
  //             },
  //             {
  //               path: 'detail',
  //               Component: CompanyDetail,
  //             },
  //             {
  //               path: 'add',
  //               Component: AddSupplier,
  //             },
  //             {
  //               path: 'edit/:id',
  //               Component: EditSupplier,
  //             },
  //           ],
  //         },
  //         // you can add more protected pages here
  //       ],
  //     },
  //   ],
  // },
];

export default routes;