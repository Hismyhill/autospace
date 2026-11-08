import type * as runtime from '@prisma/client/runtime/client'
import type * as Prisma from '../internal/prismaNamespace.js'
export type CredentialsModel =
  runtime.Types.Result.DefaultSelection<Prisma.$CredentialsPayload>
export type AggregateCredentials = {
  _count: CredentialsCountAggregateOutputType | null
  _min: CredentialsMinAggregateOutputType | null
  _max: CredentialsMaxAggregateOutputType | null
}
export type CredentialsMinAggregateOutputType = {
  uid: string | null
  email: string | null
  passwordHash: string | null
  createdAt: Date | null
  updatedAt: Date | null
}
export type CredentialsMaxAggregateOutputType = {
  uid: string | null
  email: string | null
  passwordHash: string | null
  createdAt: Date | null
  updatedAt: Date | null
}
export type CredentialsCountAggregateOutputType = {
  uid: number
  email: number
  passwordHash: number
  createdAt: number
  updatedAt: number
  _all: number
}
export type CredentialsMinAggregateInputType = {
  uid?: true
  email?: true
  passwordHash?: true
  createdAt?: true
  updatedAt?: true
}
export type CredentialsMaxAggregateInputType = {
  uid?: true
  email?: true
  passwordHash?: true
  createdAt?: true
  updatedAt?: true
}
export type CredentialsCountAggregateInputType = {
  uid?: true
  email?: true
  passwordHash?: true
  createdAt?: true
  updatedAt?: true
  _all?: true
}
export type CredentialsAggregateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.CredentialsWhereInput
  orderBy?:
    | Prisma.CredentialsOrderByWithRelationInput
    | Prisma.CredentialsOrderByWithRelationInput[]
  cursor?: Prisma.CredentialsWhereUniqueInput
  take?: number
  skip?: number
  _count?: true | CredentialsCountAggregateInputType
  _min?: CredentialsMinAggregateInputType
  _max?: CredentialsMaxAggregateInputType
}
export type GetCredentialsAggregateType<T extends CredentialsAggregateArgs> = {
  [P in keyof T & keyof AggregateCredentials]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateCredentials[P]>
    : Prisma.GetScalarType<T[P], AggregateCredentials[P]>
}
export type CredentialsGroupByArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.CredentialsWhereInput
  orderBy?:
    | Prisma.CredentialsOrderByWithAggregationInput
    | Prisma.CredentialsOrderByWithAggregationInput[]
  by: Prisma.CredentialsScalarFieldEnum[] | Prisma.CredentialsScalarFieldEnum
  having?: Prisma.CredentialsScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: CredentialsCountAggregateInputType | true
  _min?: CredentialsMinAggregateInputType
  _max?: CredentialsMaxAggregateInputType
}
export type CredentialsGroupByOutputType = {
  uid: string
  email: string
  passwordHash: string
  createdAt: Date
  updatedAt: Date
  _count: CredentialsCountAggregateOutputType | null
  _min: CredentialsMinAggregateOutputType | null
  _max: CredentialsMaxAggregateOutputType | null
}
export type GetCredentialsGroupByPayload<T extends CredentialsGroupByArgs> =
  Prisma.PrismaPromise<
    Array<
      Prisma.PickEnumerable<CredentialsGroupByOutputType, T['by']> & {
        [P in keyof T & keyof CredentialsGroupByOutputType]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], CredentialsGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], CredentialsGroupByOutputType[P]>
      }
    >
  >
export type CredentialsWhereInput = {
  AND?: Prisma.CredentialsWhereInput | Prisma.CredentialsWhereInput[]
  OR?: Prisma.CredentialsWhereInput[]
  NOT?: Prisma.CredentialsWhereInput | Prisma.CredentialsWhereInput[]
  uid?: Prisma.StringFilter<'Credentials'> | string
  email?: Prisma.StringFilter<'Credentials'> | string
  passwordHash?: Prisma.StringFilter<'Credentials'> | string
  createdAt?: Prisma.DateTimeFilter<'Credentials'> | Date | string
  updatedAt?: Prisma.DateTimeFilter<'Credentials'> | Date | string
  user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>
}
export type CredentialsOrderByWithRelationInput = {
  uid?: Prisma.SortOrder
  email?: Prisma.SortOrder
  passwordHash?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  user?: Prisma.UserOrderByWithRelationInput
}
export type CredentialsWhereUniqueInput = Prisma.AtLeast<
  {
    uid?: string
    email?: string
    AND?: Prisma.CredentialsWhereInput | Prisma.CredentialsWhereInput[]
    OR?: Prisma.CredentialsWhereInput[]
    NOT?: Prisma.CredentialsWhereInput | Prisma.CredentialsWhereInput[]
    passwordHash?: Prisma.StringFilter<'Credentials'> | string
    createdAt?: Prisma.DateTimeFilter<'Credentials'> | Date | string
    updatedAt?: Prisma.DateTimeFilter<'Credentials'> | Date | string
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>
  },
  'uid' | 'email'
>
export type CredentialsOrderByWithAggregationInput = {
  uid?: Prisma.SortOrder
  email?: Prisma.SortOrder
  passwordHash?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
  _count?: Prisma.CredentialsCountOrderByAggregateInput
  _max?: Prisma.CredentialsMaxOrderByAggregateInput
  _min?: Prisma.CredentialsMinOrderByAggregateInput
}
export type CredentialsScalarWhereWithAggregatesInput = {
  AND?:
    | Prisma.CredentialsScalarWhereWithAggregatesInput
    | Prisma.CredentialsScalarWhereWithAggregatesInput[]
  OR?: Prisma.CredentialsScalarWhereWithAggregatesInput[]
  NOT?:
    | Prisma.CredentialsScalarWhereWithAggregatesInput
    | Prisma.CredentialsScalarWhereWithAggregatesInput[]
  uid?: Prisma.StringWithAggregatesFilter<'Credentials'> | string
  email?: Prisma.StringWithAggregatesFilter<'Credentials'> | string
  passwordHash?: Prisma.StringWithAggregatesFilter<'Credentials'> | string
  createdAt?: Prisma.DateTimeWithAggregatesFilter<'Credentials'> | Date | string
  updatedAt?: Prisma.DateTimeWithAggregatesFilter<'Credentials'> | Date | string
}
export type CredentialsCreateInput = {
  email: string
  passwordHash: string
  createdAt?: Date | string
  updatedAt?: Date | string
  user: Prisma.UserCreateNestedOneWithoutCredentialsInput
}
export type CredentialsUncheckedCreateInput = {
  uid: string
  email: string
  passwordHash: string
  createdAt?: Date | string
  updatedAt?: Date | string
}
export type CredentialsUpdateInput = {
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  user?: Prisma.UserUpdateOneRequiredWithoutCredentialsNestedInput
}
export type CredentialsUncheckedUpdateInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}
export type CredentialsCreateManyInput = {
  uid: string
  email: string
  passwordHash: string
  createdAt?: Date | string
  updatedAt?: Date | string
}
export type CredentialsUpdateManyMutationInput = {
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}
export type CredentialsUncheckedUpdateManyInput = {
  uid?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}
export type CredentialsNullableScalarRelationFilter = {
  is?: Prisma.CredentialsWhereInput | null
  isNot?: Prisma.CredentialsWhereInput | null
}
export type CredentialsCountOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  email?: Prisma.SortOrder
  passwordHash?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
}
export type CredentialsMaxOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  email?: Prisma.SortOrder
  passwordHash?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
}
export type CredentialsMinOrderByAggregateInput = {
  uid?: Prisma.SortOrder
  email?: Prisma.SortOrder
  passwordHash?: Prisma.SortOrder
  createdAt?: Prisma.SortOrder
  updatedAt?: Prisma.SortOrder
}
export type CredentialsCreateNestedOneWithoutUserInput = {
  create?: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
  connectOrCreate?: Prisma.CredentialsCreateOrConnectWithoutUserInput
  connect?: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsUncheckedCreateNestedOneWithoutUserInput = {
  create?: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
  connectOrCreate?: Prisma.CredentialsCreateOrConnectWithoutUserInput
  connect?: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsUpdateOneWithoutUserNestedInput = {
  create?: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
  connectOrCreate?: Prisma.CredentialsCreateOrConnectWithoutUserInput
  upsert?: Prisma.CredentialsUpsertWithoutUserInput
  disconnect?: Prisma.CredentialsWhereInput | boolean
  delete?: Prisma.CredentialsWhereInput | boolean
  connect?: Prisma.CredentialsWhereUniqueInput
  update?: Prisma.XOR<
    Prisma.XOR<
      Prisma.CredentialsUpdateToOneWithWhereWithoutUserInput,
      Prisma.CredentialsUpdateWithoutUserInput
    >,
    Prisma.CredentialsUncheckedUpdateWithoutUserInput
  >
}
export type CredentialsUncheckedUpdateOneWithoutUserNestedInput = {
  create?: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
  connectOrCreate?: Prisma.CredentialsCreateOrConnectWithoutUserInput
  upsert?: Prisma.CredentialsUpsertWithoutUserInput
  disconnect?: Prisma.CredentialsWhereInput | boolean
  delete?: Prisma.CredentialsWhereInput | boolean
  connect?: Prisma.CredentialsWhereUniqueInput
  update?: Prisma.XOR<
    Prisma.XOR<
      Prisma.CredentialsUpdateToOneWithWhereWithoutUserInput,
      Prisma.CredentialsUpdateWithoutUserInput
    >,
    Prisma.CredentialsUncheckedUpdateWithoutUserInput
  >
}
export type CredentialsCreateWithoutUserInput = {
  email: string
  passwordHash: string
  createdAt?: Date | string
  updatedAt?: Date | string
}
export type CredentialsUncheckedCreateWithoutUserInput = {
  email: string
  passwordHash: string
  createdAt?: Date | string
  updatedAt?: Date | string
}
export type CredentialsCreateOrConnectWithoutUserInput = {
  where: Prisma.CredentialsWhereUniqueInput
  create: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
}
export type CredentialsUpsertWithoutUserInput = {
  update: Prisma.XOR<
    Prisma.CredentialsUpdateWithoutUserInput,
    Prisma.CredentialsUncheckedUpdateWithoutUserInput
  >
  create: Prisma.XOR<
    Prisma.CredentialsCreateWithoutUserInput,
    Prisma.CredentialsUncheckedCreateWithoutUserInput
  >
  where?: Prisma.CredentialsWhereInput
}
export type CredentialsUpdateToOneWithWhereWithoutUserInput = {
  where?: Prisma.CredentialsWhereInput
  data: Prisma.XOR<
    Prisma.CredentialsUpdateWithoutUserInput,
    Prisma.CredentialsUncheckedUpdateWithoutUserInput
  >
}
export type CredentialsUpdateWithoutUserInput = {
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}
export type CredentialsUncheckedUpdateWithoutUserInput = {
  email?: Prisma.StringFieldUpdateOperationsInput | string
  passwordHash?: Prisma.StringFieldUpdateOperationsInput | string
  createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}
export type CredentialsSelect<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
  },
  ExtArgs['result']['credentials']
>
export type CredentialsSelectCreateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
  },
  ExtArgs['result']['credentials']
>
export type CredentialsSelectUpdateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetSelect<
  {
    uid?: boolean
    email?: boolean
    passwordHash?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
  },
  ExtArgs['result']['credentials']
>
export type CredentialsSelectScalar = {
  uid?: boolean
  email?: boolean
  passwordHash?: boolean
  createdAt?: boolean
  updatedAt?: boolean
}
export type CredentialsOmit<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = runtime.Types.Extensions.GetOmit<
  'uid' | 'email' | 'passwordHash' | 'createdAt' | 'updatedAt',
  ExtArgs['result']['credentials']
>
export type CredentialsInclude<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
}
export type CredentialsIncludeCreateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
}
export type CredentialsIncludeUpdateManyAndReturn<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  user?: boolean | Prisma.UserDefaultArgs<ExtArgs>
}
export type $CredentialsPayload<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  name: 'Credentials'
  objects: {
    user: Prisma.$UserPayload<ExtArgs>
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<
    {
      uid: string
      email: string
      passwordHash: string
      createdAt: Date
      updatedAt: Date
    },
    ExtArgs['result']['credentials']
  >
  composites: {}
}
export type CredentialsGetPayload<
  S extends boolean | null | undefined | CredentialsDefaultArgs,
> = runtime.Types.Result.GetResult<Prisma.$CredentialsPayload, S>
export type CredentialsCountArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = Omit<
  CredentialsFindManyArgs,
  'select' | 'include' | 'distinct' | 'omit'
> & {
  select?: CredentialsCountAggregateInputType | true
}
export interface CredentialsDelegate<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
  GlobalOmitOptions = {},
> {
  [K: symbol]: {
    types: Prisma.TypeMap<ExtArgs>['model']['Credentials']
    meta: {
      name: 'Credentials'
    }
  }
  findUnique<T extends CredentialsFindUniqueArgs>(
    args: Prisma.SelectSubset<T, CredentialsFindUniqueArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findUnique',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  findUniqueOrThrow<T extends CredentialsFindUniqueOrThrowArgs>(
    args: Prisma.SelectSubset<T, CredentialsFindUniqueOrThrowArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findUniqueOrThrow',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  findFirst<T extends CredentialsFindFirstArgs>(
    args?: Prisma.SelectSubset<T, CredentialsFindFirstArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findFirst',
      GlobalOmitOptions
    > | null,
    null,
    ExtArgs,
    GlobalOmitOptions
  >
  findFirstOrThrow<T extends CredentialsFindFirstOrThrowArgs>(
    args?: Prisma.SelectSubset<T, CredentialsFindFirstOrThrowArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findFirstOrThrow',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  findMany<T extends CredentialsFindManyArgs>(
    args?: Prisma.SelectSubset<T, CredentialsFindManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'findMany',
      GlobalOmitOptions
    >
  >
  create<T extends CredentialsCreateArgs>(
    args: Prisma.SelectSubset<T, CredentialsCreateArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'create',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  createMany<T extends CredentialsCreateManyArgs>(
    args?: Prisma.SelectSubset<T, CredentialsCreateManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  createManyAndReturn<T extends CredentialsCreateManyAndReturnArgs>(
    args?: Prisma.SelectSubset<T, CredentialsCreateManyAndReturnArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'createManyAndReturn',
      GlobalOmitOptions
    >
  >
  delete<T extends CredentialsDeleteArgs>(
    args: Prisma.SelectSubset<T, CredentialsDeleteArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'delete',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  update<T extends CredentialsUpdateArgs>(
    args: Prisma.SelectSubset<T, CredentialsUpdateArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'update',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  deleteMany<T extends CredentialsDeleteManyArgs>(
    args?: Prisma.SelectSubset<T, CredentialsDeleteManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  updateMany<T extends CredentialsUpdateManyArgs>(
    args: Prisma.SelectSubset<T, CredentialsUpdateManyArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<Prisma.BatchPayload>
  updateManyAndReturn<T extends CredentialsUpdateManyAndReturnArgs>(
    args: Prisma.SelectSubset<T, CredentialsUpdateManyAndReturnArgs<ExtArgs>>,
  ): Prisma.PrismaPromise<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'updateManyAndReturn',
      GlobalOmitOptions
    >
  >
  upsert<T extends CredentialsUpsertArgs>(
    args: Prisma.SelectSubset<T, CredentialsUpsertArgs<ExtArgs>>,
  ): Prisma.Prisma__CredentialsClient<
    runtime.Types.Result.GetResult<
      Prisma.$CredentialsPayload<ExtArgs>,
      T,
      'upsert',
      GlobalOmitOptions
    >,
    never,
    ExtArgs,
    GlobalOmitOptions
  >
  count<T extends CredentialsCountArgs>(
    args?: Prisma.Subset<T, CredentialsCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], CredentialsCountAggregateOutputType>
      : number
  >
  aggregate<T extends CredentialsAggregateArgs>(
    args: Prisma.Subset<T, CredentialsAggregateArgs>,
  ): Prisma.PrismaPromise<GetCredentialsAggregateType<T>>
  groupBy<
    T extends CredentialsGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends (Prisma.True extends HasSelectOrTake
      ? {
          orderBy: CredentialsGroupByArgs['orderBy']
        }
      : {
          orderBy?: CredentialsGroupByArgs['orderBy']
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
    args: Prisma.SubsetIntersection<T, CredentialsGroupByArgs, OrderByArg> &
      InputErrors,
  ): {} extends InputErrors
    ? GetCredentialsGroupByPayload<T>
    : Prisma.PrismaPromise<InputErrors>
  readonly fields: CredentialsFieldRefs
}
export interface Prisma__CredentialsClient<
  T,
  Null = never,
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
  GlobalOmitOptions = {},
> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: 'PrismaPromise'
  user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(
    args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>,
  ): Prisma.Prisma__UserClient<
    | runtime.Types.Result.GetResult<
        Prisma.$UserPayload<ExtArgs>,
        T,
        'findUniqueOrThrow',
        GlobalOmitOptions
      >
    | Null,
    Null,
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
export interface CredentialsFieldRefs {
  readonly uid: Prisma.FieldRef<'Credentials', 'String'>
  readonly email: Prisma.FieldRef<'Credentials', 'String'>
  readonly passwordHash: Prisma.FieldRef<'Credentials', 'String'>
  readonly createdAt: Prisma.FieldRef<'Credentials', 'DateTime'>
  readonly updatedAt: Prisma.FieldRef<'Credentials', 'DateTime'>
}
export type CredentialsFindUniqueArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsFindUniqueOrThrowArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsFindFirstArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where?: Prisma.CredentialsWhereInput
  orderBy?:
    | Prisma.CredentialsOrderByWithRelationInput
    | Prisma.CredentialsOrderByWithRelationInput[]
  cursor?: Prisma.CredentialsWhereUniqueInput
  take?: number
  skip?: number
  distinct?:
    Prisma.CredentialsScalarFieldEnum | Prisma.CredentialsScalarFieldEnum[]
}
export type CredentialsFindFirstOrThrowArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where?: Prisma.CredentialsWhereInput
  orderBy?:
    | Prisma.CredentialsOrderByWithRelationInput
    | Prisma.CredentialsOrderByWithRelationInput[]
  cursor?: Prisma.CredentialsWhereUniqueInput
  take?: number
  skip?: number
  distinct?:
    Prisma.CredentialsScalarFieldEnum | Prisma.CredentialsScalarFieldEnum[]
}
export type CredentialsFindManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where?: Prisma.CredentialsWhereInput
  orderBy?:
    | Prisma.CredentialsOrderByWithRelationInput
    | Prisma.CredentialsOrderByWithRelationInput[]
  cursor?: Prisma.CredentialsWhereUniqueInput
  take?: number
  skip?: number
  distinct?:
    Prisma.CredentialsScalarFieldEnum | Prisma.CredentialsScalarFieldEnum[]
}
export type CredentialsCreateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  data: Prisma.XOR<
    Prisma.CredentialsCreateInput,
    Prisma.CredentialsUncheckedCreateInput
  >
}
export type CredentialsCreateManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  data: Prisma.CredentialsCreateManyInput | Prisma.CredentialsCreateManyInput[]
  skipDuplicates?: boolean
}
export type CredentialsCreateManyAndReturnArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelectCreateManyAndReturn<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  data: Prisma.CredentialsCreateManyInput | Prisma.CredentialsCreateManyInput[]
  skipDuplicates?: boolean
  include?: Prisma.CredentialsIncludeCreateManyAndReturn<ExtArgs> | null
}
export type CredentialsUpdateArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  data: Prisma.XOR<
    Prisma.CredentialsUpdateInput,
    Prisma.CredentialsUncheckedUpdateInput
  >
  where: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsUpdateManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  data: Prisma.XOR<
    Prisma.CredentialsUpdateManyMutationInput,
    Prisma.CredentialsUncheckedUpdateManyInput
  >
  where?: Prisma.CredentialsWhereInput
  limit?: number
}
export type CredentialsUpdateManyAndReturnArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelectUpdateManyAndReturn<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  data: Prisma.XOR<
    Prisma.CredentialsUpdateManyMutationInput,
    Prisma.CredentialsUncheckedUpdateManyInput
  >
  where?: Prisma.CredentialsWhereInput
  limit?: number
  include?: Prisma.CredentialsIncludeUpdateManyAndReturn<ExtArgs> | null
}
export type CredentialsUpsertArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where: Prisma.CredentialsWhereUniqueInput
  create: Prisma.XOR<
    Prisma.CredentialsCreateInput,
    Prisma.CredentialsUncheckedCreateInput
  >
  update: Prisma.XOR<
    Prisma.CredentialsUpdateInput,
    Prisma.CredentialsUncheckedUpdateInput
  >
}
export type CredentialsDeleteArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
  where: Prisma.CredentialsWhereUniqueInput
}
export type CredentialsDeleteManyArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  where?: Prisma.CredentialsWhereInput
  limit?: number
}
export type CredentialsDefaultArgs<
  ExtArgs extends runtime.Types.Extensions.InternalArgs =
    runtime.Types.Extensions.DefaultArgs,
> = {
  select?: Prisma.CredentialsSelect<ExtArgs> | null
  omit?: Prisma.CredentialsOmit<ExtArgs> | null
  include?: Prisma.CredentialsInclude<ExtArgs> | null
}
