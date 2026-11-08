import type * as runtime from '@prisma/client/runtime/client'
import type * as Prisma from '../internal/prismaNamespace.js'
export type UserModel =
  runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>
export type AggregateUser = {
  _count: UserCountAggregateOutputType | null
  _min: UserMinAggregateOutputType | null
  _max: UserMaxAggregateOutputType | null
}
export type UserMinAggregateOutputType = {
  uid: string | null
  createdAt: Date | null
  updatedAt: Date | null
  name: string | null
}
export type UserMaxAggregateOutputType = {
  uid: string | null
  createdAt: Date | null
  updatedAt: Date | null
  name: string | null
}
export type UserCountAggregateOutputType = {
  uid: number
  createdAt: number
  updatedAt: number
  name: number
  _all: number
}
export type UserMinAggregateInputType = {
  uid?: true
  createdAt?: true
  updatedAt?: true
  name?: true
}
export type UserMaxAggregateInputType = {
  uid?: true
  createdAt?: true
  updatedAt?: true
  name?: true
}
export type UserCountAggregateInputType = {
  uid?: true
  createdAt?: true
  updatedAt?: true
  name?: true
  _all?: true
}
export type UserAggregateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.UserWhereInput
  orderBy?:
    Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[]
  cursor?: Prisma.UserWhereUniqueInput
  take?: number
  skip?: number
  _count?: true | UserCountAggregateInputType
  _min?: UserMinAggregateInputType
  _max?: UserMaxAggregateInputType
}
export type GetUserAggregateType<T extends UserAggregateArgs> = {
  [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateUser[P]>
    : Prisma.GetScalarType<T[P], AggregateUser[P]>
}
export type UserGroupByArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.UserWhereInput
  orderBy?:
    | Prisma.UserOrderByWithAggregationInput
    | Prisma.UserOrderByWithAggregationInput[]
  by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum
  having?: Prisma.UserScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: UserCountAggregateInputType | true
  _min?: UserMinAggregateInputType
  _max?: UserMaxAggregateInputType
}
export type UserGroupByOutputType = {
  uid: string
  createdAt: Date
  updatedAt: Date
  name: string | null
  _count: UserCountAggregateOutputType | null
  _min: UserMinAggregateOutputType | null
  _max: UserMaxAggregateOutputType | null
}
export type GetUserGroupByPayload<T extends UserGroupByArgs> =
  Prisma.PrismaPromise<
    Array<
      Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
        [P in keyof T & keyof UserGroupByOutputType]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>
      }
    >
  >
export type UserWhereInput = {
  AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[]
  OR?: Prisma.UserWhereInput[]
  NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[]
  uid?: Prisma.StringFilter<'User'> | string
  createdAt?: Prisma.DateTimeFilter<'User'> | Date | string
  updatedAt?: Prisma.DateTimeFilter<'User'> | Date | string
  name?: Prisma.StringNullableFilter<'User'> | string | null
  credentials?: Prisma.XOR<
    Prisma.CredentialsNullableScalarRelationFilter,
    Prisma.CredentialsWhereInput
  > | null
  authProvider?: Prisma.XOR<
    Prisma.AuthProviderNullableScalarRelationFilter,
    Prisma.AuthProviderWhereInput
  > | null
  admin?: Prisma.XOR<
    Prisma.AdminNullableScalarRelationFilter,
    Prisma.AdminWhereInput
  > | null
}
export type UserOrderByWithRelationInput = {
  uid?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  name?: Prisma.SortOrderInput | Prisma.SortOrder
  credentials?: Prisma.CredentialsOrderByWithRelationInput
  authProvider?: Prisma.AuthProviderOrderByWithRelationInput
  admin?: Prisma.AdminOrderByWithRelationInput
}
export type UserWhereUniqueInput = Prisma.AtLeast<
  {
    uid?: string
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[]
    OR?: Prisma.UserWhereInput[]
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[]
    createdAt?: Prisma.DateTimeFilter<'User'> | Date | string
    updatedAt?: Prisma.DateTimeFilter<'User'> | Date | string
    name?: Prisma.StringNullableFilter<'User'> | string | null
    credentials?: Prisma.XOR<
      Prisma.CredentialsNullableScalarRelationFilter,
      Prisma.CredentialsWhereInput
    > | null
    authProvider?: Prisma.XOR<
      Prisma.AuthProviderNullableScalarRelationFilter,
      Prisma.AuthProviderWhereInput
    > | null
    admin?: Prisma.XOR<
      Prisma.AdminNullableScalarRelationFilter,
      Prisma.AdminWhereInput
    > | null
  },
  'uid'
>
export type UserOrderByWithAggregationInput = {
  uid?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  name?: Prisma.SortOrderInput | Prisma.SortOrder
  _count?: Prisma.UserCountOrderByAggregateInput
  _max?: Prisma.UserMaxOrderByAggregateInput
  _min?: Prisma.UserMinOrderByAggregateInput
}
export type UserScalarWhereWithAggregatesInput = {
  AND?:
    | Prisma.UserScalarWhereWithAggregatesInput
    | Prisma.UserScalarWhereWithAggregatesInput[]
  OR?: Prisma.UserScalarWhereWithAggregatesInput[]
  NOT?:
    | Prisma.UserScalarWhereWithAggregatesInput
    | Prisma.UserScalarWhereWithAggregatesInput[]
  uid?: Prisma.StringWithAggregatesFilter<'User'> | string
  createdAt?: Prisma.DateTimeWithAggregatesFilter<'User'> | Date | string
  updatedAt?: Prisma.DateTimeWithAggregatesFilter<'User'> | Date | string
  name?: Prisma.StringNullableWithAggregatesFilter<'User'> | string | null
}
export type UserCreateInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsCreateNestedOneWithoutUserInput
  authProvider?: Prisma.AuthProviderCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminCreateNestedOneWithoutUserInput
}
export type UserUncheckedCreateInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsUncheckedCreateNestedOneWithoutUserInput
  authProvider?: Prisma.AuthProviderUncheckedCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminUncheckedCreateNestedOneWithoutUserInput
}
export type UserUpdateInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUpdateOneWithoutUserNestedInput
  authProvider?: Prisma.AuthProviderUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUpdateOneWithoutUserNestedInput
}
export type UserUncheckedUpdateInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUncheckedUpdateOneWithoutUserNestedInput
  authProvider?: Prisma.AuthProviderUncheckedUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUncheckedUpdateOneWithoutUserNestedInput
}
export type UserCreateManyInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
}
export type UserUpdateManyMutationInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}
export type UserUncheckedUpdateManyInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}
export type UserCountOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  name?: Prisma.SortOrder
}
export type UserMaxOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  name?: Prisma.SortOrder
}
export type UserMinOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  name?: Prisma.SortOrder
}
export type UserScalarRelationFilter = {
  is?: Prisma.UserWhereInput
  isNot?: Prisma.UserWhereInput
}
export type StringFieldUpdateOperationsInput = {
  set?: string
}
export type DateTimeFieldUpdateOperationsInput = {
  set?: Date | string
}
export type NullableStringFieldUpdateOperationsInput = {
  set?: string | null
}
export type UserCreateNestedOneWithoutAdminInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutAdminInput,
    Prisma.UserUncheckedCreateWithoutAdminInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdminInput
  connect?: Prisma.UserWhereUniqueInput
}
export type UserUpdateOneRequiredWithoutAdminNestedInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutAdminInput,
    Prisma.UserUncheckedCreateWithoutAdminInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutAdminInput
  upsert?: Prisma.UserUpsertWithoutAdminInput
  connect?: Prisma.UserWhereUniqueInput
  update?: Prisma.XOR<
    Prisma.XOR<
      Prisma.UserUpdateToOneWithWhereWithoutAdminInput,
      Prisma.UserUpdateWithoutAdminInput
    >,
    Prisma.UserUncheckedUpdateWithoutAdminInput
  >
}
export type UserCreateNestedOneWithoutCredentialsInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutCredentialsInput,
    Prisma.UserUncheckedCreateWithoutCredentialsInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutCredentialsInput
  connect?: Prisma.UserWhereUniqueInput
}
export type UserUpdateOneRequiredWithoutCredentialsNestedInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutCredentialsInput,
    Prisma.UserUncheckedCreateWithoutCredentialsInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutCredentialsInput
  upsert?: Prisma.UserUpsertWithoutCredentialsInput
  connect?: Prisma.UserWhereUniqueInput
  update?: Prisma.XOR<
    Prisma.XOR<
      Prisma.UserUpdateToOneWithWhereWithoutCredentialsInput,
      Prisma.UserUpdateWithoutCredentialsInput
    >,
    Prisma.UserUncheckedUpdateWithoutCredentialsInput
  >
}
export type UserCreateNestedOneWithoutAuthProviderInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutAuthProviderInput,
    Prisma.UserUncheckedCreateWithoutAuthProviderInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuthProviderInput
  connect?: Prisma.UserWhereUniqueInput
}
export type UserUpdateOneRequiredWithoutAuthProviderNestedInput = {
  create?: Prisma.XOR<
    Prisma.UserCreateWithoutAuthProviderInput,
    Prisma.UserUncheckedCreateWithoutAuthProviderInput
  >
  connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuthProviderInput
  upsert?: Prisma.UserUpsertWithoutAuthProviderInput
  connect?: Prisma.UserWhereUniqueInput
  update?: Prisma.XOR<
    Prisma.XOR<
      Prisma.UserUpdateToOneWithWhereWithoutAuthProviderInput,
      Prisma.UserUpdateWithoutAuthProviderInput
    >,
    Prisma.UserUncheckedUpdateWithoutAuthProviderInput
  >
}
export type UserCreateWithoutAdminInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsCreateNestedOneWithoutUserInput
  authProvider?: Prisma.AuthProviderCreateNestedOneWithoutUserInput
}
export type UserUncheckedCreateWithoutAdminInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsUncheckedCreateNestedOneWithoutUserInput
  authProvider?: Prisma.AuthProviderUncheckedCreateNestedOneWithoutUserInput
}
export type UserCreateOrConnectWithoutAdminInput = {
  where: Prisma.UserWhereUniqueInput
  create: Prisma.XOR<
    Prisma.UserCreateWithoutAdminInput,
    Prisma.UserUncheckedCreateWithoutAdminInput
  >
}
export type UserUpsertWithoutAdminInput = {
  update: Prisma.XOR<
    Prisma.UserUpdateWithoutAdminInput,
    Prisma.UserUncheckedUpdateWithoutAdminInput
  >
  create: Prisma.XOR<
    Prisma.UserCreateWithoutAdminInput,
    Prisma.UserUncheckedCreateWithoutAdminInput
  >
  where?: Prisma.UserWhereInput
}
export type UserUpdateToOneWithWhereWithoutAdminInput = {
  where?: Prisma.UserWhereInput
  data: Prisma.XOR<
    Prisma.UserUpdateWithoutAdminInput,
    Prisma.UserUncheckedUpdateWithoutAdminInput
  >
}
export type UserUpdateWithoutAdminInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUpdateOneWithoutUserNestedInput
  authProvider?: Prisma.AuthProviderUpdateOneWithoutUserNestedInput
}
export type UserUncheckedUpdateWithoutAdminInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUncheckedUpdateOneWithoutUserNestedInput
  authProvider?: Prisma.AuthProviderUncheckedUpdateOneWithoutUserNestedInput
}
export type UserCreateWithoutCredentialsInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  authProvider?: Prisma.AuthProviderCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminCreateNestedOneWithoutUserInput
}
export type UserUncheckedCreateWithoutCredentialsInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  authProvider?: Prisma.AuthProviderUncheckedCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminUncheckedCreateNestedOneWithoutUserInput
}
export type UserCreateOrConnectWithoutCredentialsInput = {
  where: Prisma.UserWhereUniqueInput
  create: Prisma.XOR<
    Prisma.UserCreateWithoutCredentialsInput,
    Prisma.UserUncheckedCreateWithoutCredentialsInput
  >
}
export type UserUpsertWithoutCredentialsInput = {
  update: Prisma.XOR<
    Prisma.UserUpdateWithoutCredentialsInput,
    Prisma.UserUncheckedUpdateWithoutCredentialsInput
  >
  create: Prisma.XOR<
    Prisma.UserCreateWithoutCredentialsInput,
    Prisma.UserUncheckedCreateWithoutCredentialsInput
  >
  where?: Prisma.UserWhereInput
}
export type UserUpdateToOneWithWhereWithoutCredentialsInput = {
  where?: Prisma.UserWhereInput
  data: Prisma.XOR<
    Prisma.UserUpdateWithoutCredentialsInput,
    Prisma.UserUncheckedUpdateWithoutCredentialsInput
  >
}
export type UserUpdateWithoutCredentialsInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  authProvider?: Prisma.AuthProviderUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUpdateOneWithoutUserNestedInput
}
export type UserUncheckedUpdateWithoutCredentialsInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  authProvider?: Prisma.AuthProviderUncheckedUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUncheckedUpdateOneWithoutUserNestedInput
}
export type UserCreateWithoutAuthProviderInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminCreateNestedOneWithoutUserInput
}
export type UserUncheckedCreateWithoutAuthProviderInput = {
  uid: string
  createdAt?: Date | string
  updatedAt?: Date | string
  name?: string | null
  credentials?: Prisma.CredentialsUncheckedCreateNestedOneWithoutUserInput
  admin?: Prisma.AdminUncheckedCreateNestedOneWithoutUserInput
}
export type UserCreateOrConnectWithoutAuthProviderInput = {
  where: Prisma.UserWhereUniqueInput
  create: Prisma.XOR<
    Prisma.UserCreateWithoutAuthProviderInput,
    Prisma.UserUncheckedCreateWithoutAuthProviderInput
  >
}
export type UserUpsertWithoutAuthProviderInput = {
  update: Prisma.XOR<
    Prisma.UserUpdateWithoutAuthProviderInput,
    Prisma.UserUncheckedUpdateWithoutAuthProviderInput
  >
  create: Prisma.XOR<
    Prisma.UserCreateWithoutAuthProviderInput,
    Prisma.UserUncheckedCreateWithoutAuthProviderInput
  >
  where?: Prisma.UserWhereInput
}
export type UserUpdateToOneWithWhereWithoutAuthProviderInput = {
  where?: Prisma.UserWhereInput
  data: Prisma.XOR<
    Prisma.UserUpdateWithoutAuthProviderInput,
    Prisma.UserUncheckedUpdateWithoutAuthProviderInput
  >
}
export type UserUpdateWithoutAuthProviderInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUpdateOneWithoutUserNestedInput
}
export type UserUncheckedUpdateWithoutAuthProviderInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  name?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  credentials?: Prisma.CredentialsUncheckedUpdateOneWithoutUserNestedInput
  admin?: Prisma.AdminUncheckedUpdateOneWithoutUserNestedInput
}
export type UserSelect<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
    credentials?: boolean | Prisma.User$credentialsArgs<ExtArgs>
    authProvider?: boolean | Prisma.User$authProviderArgs<ExtArgs>
    admin?: boolean | Prisma.User$adminArgs<ExtArgs>
  },
  ExtArgs['result']['user']
>
export type UserSelectCreateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
  },
  ExtArgs['result']['user']
>
export type UserSelectUpdateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
  },
  ExtArgs['result']['user']
>
export type UserSelectScalar = {
  uid?: boolean
  createdAt?: boolean
  updatedAt?: boolean
  name?: boolean
}
export type UserOmit<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetOmit<
  'uid' | 'createdAt' | 'updatedAt' | 'name',
  ExtArgs['result']['user']
>
export type UserInclude<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  credentials?: boolean | Prisma.User$credentialsArgs<ExtArgs>
  authProvider?: boolean | Prisma.User$authProviderArgs<ExtArgs>
  admin?: boolean | Prisma.User$adminArgs<ExtArgs>
}
export type UserIncludeCreateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {}
export type UserIncludeUpdateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {}
export type $UserPayload<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  name: 'User'
  objects: {
    credentials: Prisma.$CredentialsPayload<ExtArgs> | null
    authProvider: Prisma.$AuthProviderPayload<ExtArgs> | null
    admin: Prisma.$AdminPayload<ExtArgs> | null
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<
    {
      uid: string
      createdAt: Date
      updatedAt: Date
      name: string | null
    },
    ExtArgs['result']['user']
  >
  composites: {}
}
export type UserGetPayload<
  S extends boolean | null | undefined | UserDefaultArgs,
> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>
export type UserCountArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
  select?: UserCountAggregateInputType | true
}
export interface UserDelegate<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
  GlobalOmitOptions = {},
> {
  [K: symbol]: {
    types: Prisma.TypeMap<ExtArgs>['model']['User']
    meta: {
      name: 'User'
    }
  }
  findUnique<T extends UserFindUniqueArgs>(
    args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'findUnique',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(
    args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'findUniqueOrThrow',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  findFirst<T extends UserFindFirstArgs>(
    args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'findFirst',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(
    args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'findFirstOrThrow',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  findMany<T extends UserFindManyArgs>(
    args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'findMany',
      GlobalOmitOptions
    >
  >
  create<T extends UserCreateArgs>(
    args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'create',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  createMany<T extends UserCreateManyArgs>(
    args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  createManyAndReturn<T extends UserCreateManyAndReturnArgs>(
    args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'createManyAndReturn',
      GlobalOmitOptions
    >
  >
  delete<T extends UserDeleteArgs>(
    args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'delete',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  update<T extends UserUpdateArgs>(
    args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'update',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  deleteMany<T extends UserDeleteManyArgs>(
    args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  updateMany<T extends UserUpdateManyArgs>(
    args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(
    args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'updateManyAndReturn',
      GlobalOmitOptions
    >
  >
  upsert<T extends UserUpsertArgs>(
    args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    runtime.Types.Result.GetResult<
      Prisma.$UserPayload<ExtArgs>,
      T,
      'upsert',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  count<T extends UserCountArgs>(
    args?: Prisma.Subset<T, UserCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType>
      : number
  >
  aggregate<T extends UserAggregateArgs>(
    args: Prisma.Subset<T, UserAggregateArgs>,
  ): Prisma.PrismaPromise<GetUserAggregateType<T>>
  groupBy<
    T extends UserGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends (Prisma.True extends HasSelectOrTake
      ? {
          orderBy: UserGroupByArgs['orderBy']
        }
      : {
          orderBy?: UserGroupByArgs['orderBy']
        }),
    OrderFields extends Prisma.ExcludeUnderscoreKeys<
      Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>
    >,
    ByFields extends Prisma.MaybeTupleToUnion<T['by']>,
    ByValid extends Prisma.Has<ByFields, OrderFields>,
    HavingFields extends Prisma.GetHavingFields<T['having']>,
    HavingValid extends Prisma.Has<ByFields, HavingFields>,
    ByEmpty extends (T['by'] extends never[] ? Prisma.True : Prisma.False),
    InputErrors extends (ByEmpty extends Prisma.True
      ? `Error: "by" must not be empty.`
      : HavingValid extends Prisma.False
        ? {
            [P in HavingFields]: P extends ByFields
              ? never
              : P extends string
                ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
                : [
                    Error,
                    'Field ',
                    P,
                    ` in "having" needs to be provided in "by"`,
                  ]
          }[HavingFields]
        : 'take' extends Prisma.Keys<T>
          ? 'orderBy' extends Prisma.Keys<T>
            ? ByValid extends Prisma.True
              ? {}
              : {
                  [P in OrderFields]: P extends ByFields
                    ? never
                    : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
                }[OrderFields]
            : 'Error: If you provide "take", you also need to provide "orderBy"'
          : 'skip' extends Prisma.Keys<T>
            ? 'orderBy' extends Prisma.Keys<T>
              ? ByValid extends Prisma.True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
                  }[OrderFields]
              : 'Error: If you provide "skip", you also need to provide "orderBy"'
            : ByValid extends Prisma.True
              ? {}
              : {
                  [P in OrderFields]: P extends ByFields
                    ? never
                    : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
                }[OrderFields]),
  >(
    args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> &
      InputErrors,
  ): {} extends InputErrors
    ? GetUserGroupByPayload<T>
    : Prisma.PrismaPromise<InputErrors>
  readonly fields: UserFieldRefs
}
export interface Prisma__UserClient<
  T,
  Null = never,
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
  GlobalOmitOptions = {},
> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: 'PrismaPromise'
  credentials<T extends Prisma.User$credentialsArgs<ExtArgs> = {}>(
    args?: Prisma.Subset<T, Prisma.User$credentialsArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findUniqueOrThrow',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  authProvider<T extends Prisma.User$authProviderArgs<ExtArgs> = {}>(
    args?: Prisma.Subset<T, Prisma.User$authProviderArgs<ExtArgs>>,
  ): Prisma.Prisma__AuthProviderClient<
    runtime.Types.Result.GetResult<
      Prisma.$AuthProviderPayload<ExtArgs>,
      T,
      'findUniqueOrThrow',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  admin<T extends Prisma.User$adminArgs<ExtArgs> = {}>(
    args?: Prisma.Subset<T, Prisma.User$adminArgs<ExtArgs>>,
  ): Prisma.Prisma__AdminClient<
    runtime.Types.Result.GetResult<
      Prisma.$AdminPayload<ExtArgs>,
      T,
      'findUniqueOrThrow',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  then<TResult1 = T, TResult2 = never>(
    onfulfilled?:
      ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null,
    onrejected?:
      ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null,
  ): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
  catch<TResult = never>(
    onrejected?:
      ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null,
  ): runtime.Types.Utils.JsPromise<T | TResult>
  finally(
    onfinally?: (() => void) | undefined | null,
  ): runtime.Types.Utils.JsPromise<T>
}
export interface UserFieldRefs {
  readonly uid: Prisma.FieldRef<'User', 'String'>
  readonly createdAt: Prisma.FieldRef<'User', 'DateTime'>
  readonly updatedAt: Prisma.FieldRef<'User', 'DateTime'>
  readonly name: Prisma.FieldRef<'User', 'String'>
}
export type UserFindUniqueArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where: Prisma.UserWhereUniqueInput
}
export type UserFindUniqueOrThrowArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where: Prisma.UserWhereUniqueInput
}
export type UserFindFirstArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where?: Prisma.UserWhereInput
  orderBy?:
    Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[]
  cursor?: Prisma.UserWhereUniqueInput
  take?: number
  skip?: number
  distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[]
}
export type UserFindFirstOrThrowArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where?: Prisma.UserWhereInput
  orderBy?:
    Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[]
  cursor?: Prisma.UserWhereUniqueInput
  take?: number
  skip?: number
  distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[]
}
export type UserFindManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where?: Prisma.UserWhereInput
  orderBy?:
    Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[]
  cursor?: Prisma.UserWhereUniqueInput
  take?: number
  skip?: number
  distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[]
}
export type UserCreateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>
}
export type UserCreateManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[]
  skipDuplicates?: boolean
}
export type UserCreateManyAndReturnArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[]
  skipDuplicates?: boolean
}
export type UserUpdateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>
  where: Prisma.UserWhereUniqueInput
}
export type UserUpdateManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  data: Prisma.XOR<
    Prisma.UserUpdateManyMutationInput,
    Prisma.UserUncheckedUpdateManyInput
  >
  where?: Prisma.UserWhereInput
  limit?: number
}
export type UserUpdateManyAndReturnArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  data: Prisma.XOR<
    Prisma.UserUpdateManyMutationInput,
    Prisma.UserUncheckedUpdateManyInput
  >
  where?: Prisma.UserWhereInput
  limit?: number
}
export type UserUpsertArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where: Prisma.UserWhereUniqueInput
  create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>
  update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>
}
export type UserDeleteArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
  where: Prisma.UserWhereUniqueInput
}
export type UserDeleteManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.UserWhereInput
  limit?: number
}
export type User$credentialsArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where?: Prisma.CredentialsWhereInput
}
export type User$authProviderArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.AuthProviderSelect<ExtArgs> | null
  omit?: Prisma.AuthProviderOmit<ExtArgs> | null
  include?: Prisma.AuthProviderInclude<ExtArgs> | null
  where?: Prisma.AuthProviderWhereInput
}
export type User$adminArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.AdminSelect<ExtArgs> | null
  omit?: Prisma.AdminOmit<ExtArgs> | null
  include?: Prisma.AdminInclude<ExtArgs> | null
  where?: Prisma.AdminWhereInput
}
export type UserDefaultArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.UserSelect<ExtArgs> | null
  omit?: Prisma.UserOmit<ExtArgs> | null
  include?: Prisma.UserInclude<ExtArgs> | null
}
