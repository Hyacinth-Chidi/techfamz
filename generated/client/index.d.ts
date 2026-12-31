
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Post
 * 
 */
export type Post = $Result.DefaultSelection<Prisma.$PostPayload>
/**
 * Model PostDay
 * The views of one post on one day (midnight to midnight in Lagos). Post.views stays the total of all time.
 */
export type PostDay = $Result.DefaultSelection<Prisma.$PostDayPayload>
/**
 * Model Comment
 * 
 */
export type Comment = $Result.DefaultSelection<Prisma.$CommentPayload>
/**
 * Model Job
 * 
 */
export type Job = $Result.DefaultSelection<Prisma.$JobPayload>
/**
 * Model Developer
 * The former Techfamz Identity (TID). No page uses it any more; the rows stay until the owner decides.
 */
export type Developer = $Result.DefaultSelection<Prisma.$DeveloperPayload>
/**
 * Model Service
 * 
 */
export type Service = $Result.DefaultSelection<Prisma.$ServicePayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model Enquiry
 * What somebody sent with the form on /contact.
 */
export type Enquiry = $Result.DefaultSelection<Prisma.$EnquiryPayload>
/**
 * Model WriterSettings
 * 
 */
export type WriterSettings = $Result.DefaultSelection<Prisma.$WriterSettingsPayload>
/**
 * Model WriterKey
 * 
 */
export type WriterKey = $Result.DefaultSelection<Prisma.$WriterKeyPayload>
/**
 * Model WriterTopic
 * 
 */
export type WriterTopic = $Result.DefaultSelection<Prisma.$WriterTopicPayload>
/**
 * Model WriterSource
 * 
 */
export type WriterSource = $Result.DefaultSelection<Prisma.$WriterSourcePayload>
/**
 * Model WriterHeadline
 * 
 */
export type WriterHeadline = $Result.DefaultSelection<Prisma.$WriterHeadlinePayload>
/**
 * Model WriterRun
 * 
 */
export type WriterRun = $Result.DefaultSelection<Prisma.$WriterRunPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.post`: Exposes CRUD operations for the **Post** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posts
    * const posts = await prisma.post.findMany()
    * ```
    */
  get post(): Prisma.PostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.postDay`: Exposes CRUD operations for the **PostDay** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PostDays
    * const postDays = await prisma.postDay.findMany()
    * ```
    */
  get postDay(): Prisma.PostDayDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.comment`: Exposes CRUD operations for the **Comment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Comments
    * const comments = await prisma.comment.findMany()
    * ```
    */
  get comment(): Prisma.CommentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.job`: Exposes CRUD operations for the **Job** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Jobs
    * const jobs = await prisma.job.findMany()
    * ```
    */
  get job(): Prisma.JobDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.developer`: Exposes CRUD operations for the **Developer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Developers
    * const developers = await prisma.developer.findMany()
    * ```
    */
  get developer(): Prisma.DeveloperDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.service`: Exposes CRUD operations for the **Service** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Services
    * const services = await prisma.service.findMany()
    * ```
    */
  get service(): Prisma.ServiceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.enquiry`: Exposes CRUD operations for the **Enquiry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Enquiries
    * const enquiries = await prisma.enquiry.findMany()
    * ```
    */
  get enquiry(): Prisma.EnquiryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerSettings`: Exposes CRUD operations for the **WriterSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterSettings
    * const writerSettings = await prisma.writerSettings.findMany()
    * ```
    */
  get writerSettings(): Prisma.WriterSettingsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerKey`: Exposes CRUD operations for the **WriterKey** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterKeys
    * const writerKeys = await prisma.writerKey.findMany()
    * ```
    */
  get writerKey(): Prisma.WriterKeyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerTopic`: Exposes CRUD operations for the **WriterTopic** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterTopics
    * const writerTopics = await prisma.writerTopic.findMany()
    * ```
    */
  get writerTopic(): Prisma.WriterTopicDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerSource`: Exposes CRUD operations for the **WriterSource** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterSources
    * const writerSources = await prisma.writerSource.findMany()
    * ```
    */
  get writerSource(): Prisma.WriterSourceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerHeadline`: Exposes CRUD operations for the **WriterHeadline** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterHeadlines
    * const writerHeadlines = await prisma.writerHeadline.findMany()
    * ```
    */
  get writerHeadline(): Prisma.WriterHeadlineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.writerRun`: Exposes CRUD operations for the **WriterRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WriterRuns
    * const writerRuns = await prisma.writerRun.findMany()
    * ```
    */
  get writerRun(): Prisma.WriterRunDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Post: 'Post',
    PostDay: 'PostDay',
    Comment: 'Comment',
    Job: 'Job',
    Developer: 'Developer',
    Service: 'Service',
    Product: 'Product',
    Enquiry: 'Enquiry',
    WriterSettings: 'WriterSettings',
    WriterKey: 'WriterKey',
    WriterTopic: 'WriterTopic',
    WriterSource: 'WriterSource',
    WriterHeadline: 'WriterHeadline',
    WriterRun: 'WriterRun'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "post" | "postDay" | "comment" | "job" | "developer" | "service" | "product" | "enquiry" | "writerSettings" | "writerKey" | "writerTopic" | "writerSource" | "writerHeadline" | "writerRun"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Post: {
        payload: Prisma.$PostPayload<ExtArgs>
        fields: Prisma.PostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findFirst: {
            args: Prisma.PostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findMany: {
            args: Prisma.PostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          create: {
            args: Prisma.PostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          createMany: {
            args: Prisma.PostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          delete: {
            args: Prisma.PostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          update: {
            args: Prisma.PostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          deleteMany: {
            args: Prisma.PostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          upsert: {
            args: Prisma.PostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          aggregate: {
            args: Prisma.PostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePost>
          }
          groupBy: {
            args: Prisma.PostGroupByArgs<ExtArgs>
            result: $Utils.Optional<PostGroupByOutputType>[]
          }
          count: {
            args: Prisma.PostCountArgs<ExtArgs>
            result: $Utils.Optional<PostCountAggregateOutputType> | number
          }
        }
      }
      PostDay: {
        payload: Prisma.$PostDayPayload<ExtArgs>
        fields: Prisma.PostDayFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PostDayFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PostDayFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          findFirst: {
            args: Prisma.PostDayFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PostDayFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          findMany: {
            args: Prisma.PostDayFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>[]
          }
          create: {
            args: Prisma.PostDayCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          createMany: {
            args: Prisma.PostDayCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PostDayCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>[]
          }
          delete: {
            args: Prisma.PostDayDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          update: {
            args: Prisma.PostDayUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          deleteMany: {
            args: Prisma.PostDayDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PostDayUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PostDayUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>[]
          }
          upsert: {
            args: Prisma.PostDayUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostDayPayload>
          }
          aggregate: {
            args: Prisma.PostDayAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePostDay>
          }
          groupBy: {
            args: Prisma.PostDayGroupByArgs<ExtArgs>
            result: $Utils.Optional<PostDayGroupByOutputType>[]
          }
          count: {
            args: Prisma.PostDayCountArgs<ExtArgs>
            result: $Utils.Optional<PostDayCountAggregateOutputType> | number
          }
        }
      }
      Comment: {
        payload: Prisma.$CommentPayload<ExtArgs>
        fields: Prisma.CommentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          findFirst: {
            args: Prisma.CommentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          findMany: {
            args: Prisma.CommentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>[]
          }
          create: {
            args: Prisma.CommentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          createMany: {
            args: Prisma.CommentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>[]
          }
          delete: {
            args: Prisma.CommentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          update: {
            args: Prisma.CommentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          deleteMany: {
            args: Prisma.CommentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CommentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>[]
          }
          upsert: {
            args: Prisma.CommentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentPayload>
          }
          aggregate: {
            args: Prisma.CommentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateComment>
          }
          groupBy: {
            args: Prisma.CommentGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommentGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommentCountArgs<ExtArgs>
            result: $Utils.Optional<CommentCountAggregateOutputType> | number
          }
        }
      }
      Job: {
        payload: Prisma.$JobPayload<ExtArgs>
        fields: Prisma.JobFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          findFirst: {
            args: Prisma.JobFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          findMany: {
            args: Prisma.JobFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>[]
          }
          create: {
            args: Prisma.JobCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          createMany: {
            args: Prisma.JobCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>[]
          }
          delete: {
            args: Prisma.JobDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          update: {
            args: Prisma.JobUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          deleteMany: {
            args: Prisma.JobDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>[]
          }
          upsert: {
            args: Prisma.JobUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobPayload>
          }
          aggregate: {
            args: Prisma.JobAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJob>
          }
          groupBy: {
            args: Prisma.JobGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobCountArgs<ExtArgs>
            result: $Utils.Optional<JobCountAggregateOutputType> | number
          }
        }
      }
      Developer: {
        payload: Prisma.$DeveloperPayload<ExtArgs>
        fields: Prisma.DeveloperFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DeveloperFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DeveloperFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          findFirst: {
            args: Prisma.DeveloperFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DeveloperFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          findMany: {
            args: Prisma.DeveloperFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>[]
          }
          create: {
            args: Prisma.DeveloperCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          createMany: {
            args: Prisma.DeveloperCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DeveloperCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>[]
          }
          delete: {
            args: Prisma.DeveloperDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          update: {
            args: Prisma.DeveloperUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          deleteMany: {
            args: Prisma.DeveloperDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DeveloperUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DeveloperUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>[]
          }
          upsert: {
            args: Prisma.DeveloperUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeveloperPayload>
          }
          aggregate: {
            args: Prisma.DeveloperAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDeveloper>
          }
          groupBy: {
            args: Prisma.DeveloperGroupByArgs<ExtArgs>
            result: $Utils.Optional<DeveloperGroupByOutputType>[]
          }
          count: {
            args: Prisma.DeveloperCountArgs<ExtArgs>
            result: $Utils.Optional<DeveloperCountAggregateOutputType> | number
          }
        }
      }
      Service: {
        payload: Prisma.$ServicePayload<ExtArgs>
        fields: Prisma.ServiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          findFirst: {
            args: Prisma.ServiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          findMany: {
            args: Prisma.ServiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          create: {
            args: Prisma.ServiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          createMany: {
            args: Prisma.ServiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          delete: {
            args: Prisma.ServiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          update: {
            args: Prisma.ServiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          deleteMany: {
            args: Prisma.ServiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServiceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          upsert: {
            args: Prisma.ServiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          aggregate: {
            args: Prisma.ServiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateService>
          }
          groupBy: {
            args: Prisma.ServiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServiceCountArgs<ExtArgs>
            result: $Utils.Optional<ServiceCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      Enquiry: {
        payload: Prisma.$EnquiryPayload<ExtArgs>
        fields: Prisma.EnquiryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EnquiryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EnquiryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          findFirst: {
            args: Prisma.EnquiryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EnquiryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          findMany: {
            args: Prisma.EnquiryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>[]
          }
          create: {
            args: Prisma.EnquiryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          createMany: {
            args: Prisma.EnquiryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EnquiryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>[]
          }
          delete: {
            args: Prisma.EnquiryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          update: {
            args: Prisma.EnquiryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          deleteMany: {
            args: Prisma.EnquiryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EnquiryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EnquiryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>[]
          }
          upsert: {
            args: Prisma.EnquiryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnquiryPayload>
          }
          aggregate: {
            args: Prisma.EnquiryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEnquiry>
          }
          groupBy: {
            args: Prisma.EnquiryGroupByArgs<ExtArgs>
            result: $Utils.Optional<EnquiryGroupByOutputType>[]
          }
          count: {
            args: Prisma.EnquiryCountArgs<ExtArgs>
            result: $Utils.Optional<EnquiryCountAggregateOutputType> | number
          }
        }
      }
      WriterSettings: {
        payload: Prisma.$WriterSettingsPayload<ExtArgs>
        fields: Prisma.WriterSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          findFirst: {
            args: Prisma.WriterSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          findMany: {
            args: Prisma.WriterSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>[]
          }
          create: {
            args: Prisma.WriterSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          createMany: {
            args: Prisma.WriterSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>[]
          }
          delete: {
            args: Prisma.WriterSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          update: {
            args: Prisma.WriterSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          deleteMany: {
            args: Prisma.WriterSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterSettingsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>[]
          }
          upsert: {
            args: Prisma.WriterSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSettingsPayload>
          }
          aggregate: {
            args: Prisma.WriterSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterSettings>
          }
          groupBy: {
            args: Prisma.WriterSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<WriterSettingsCountAggregateOutputType> | number
          }
        }
      }
      WriterKey: {
        payload: Prisma.$WriterKeyPayload<ExtArgs>
        fields: Prisma.WriterKeyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterKeyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterKeyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          findFirst: {
            args: Prisma.WriterKeyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterKeyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          findMany: {
            args: Prisma.WriterKeyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>[]
          }
          create: {
            args: Prisma.WriterKeyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          createMany: {
            args: Prisma.WriterKeyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterKeyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>[]
          }
          delete: {
            args: Prisma.WriterKeyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          update: {
            args: Prisma.WriterKeyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          deleteMany: {
            args: Prisma.WriterKeyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterKeyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterKeyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>[]
          }
          upsert: {
            args: Prisma.WriterKeyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterKeyPayload>
          }
          aggregate: {
            args: Prisma.WriterKeyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterKey>
          }
          groupBy: {
            args: Prisma.WriterKeyGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterKeyGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterKeyCountArgs<ExtArgs>
            result: $Utils.Optional<WriterKeyCountAggregateOutputType> | number
          }
        }
      }
      WriterTopic: {
        payload: Prisma.$WriterTopicPayload<ExtArgs>
        fields: Prisma.WriterTopicFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterTopicFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterTopicFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          findFirst: {
            args: Prisma.WriterTopicFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterTopicFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          findMany: {
            args: Prisma.WriterTopicFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>[]
          }
          create: {
            args: Prisma.WriterTopicCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          createMany: {
            args: Prisma.WriterTopicCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterTopicCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>[]
          }
          delete: {
            args: Prisma.WriterTopicDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          update: {
            args: Prisma.WriterTopicUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          deleteMany: {
            args: Prisma.WriterTopicDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterTopicUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterTopicUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>[]
          }
          upsert: {
            args: Prisma.WriterTopicUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterTopicPayload>
          }
          aggregate: {
            args: Prisma.WriterTopicAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterTopic>
          }
          groupBy: {
            args: Prisma.WriterTopicGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterTopicGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterTopicCountArgs<ExtArgs>
            result: $Utils.Optional<WriterTopicCountAggregateOutputType> | number
          }
        }
      }
      WriterSource: {
        payload: Prisma.$WriterSourcePayload<ExtArgs>
        fields: Prisma.WriterSourceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterSourceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterSourceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          findFirst: {
            args: Prisma.WriterSourceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterSourceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          findMany: {
            args: Prisma.WriterSourceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>[]
          }
          create: {
            args: Prisma.WriterSourceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          createMany: {
            args: Prisma.WriterSourceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterSourceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>[]
          }
          delete: {
            args: Prisma.WriterSourceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          update: {
            args: Prisma.WriterSourceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          deleteMany: {
            args: Prisma.WriterSourceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterSourceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterSourceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>[]
          }
          upsert: {
            args: Prisma.WriterSourceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterSourcePayload>
          }
          aggregate: {
            args: Prisma.WriterSourceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterSource>
          }
          groupBy: {
            args: Prisma.WriterSourceGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterSourceGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterSourceCountArgs<ExtArgs>
            result: $Utils.Optional<WriterSourceCountAggregateOutputType> | number
          }
        }
      }
      WriterHeadline: {
        payload: Prisma.$WriterHeadlinePayload<ExtArgs>
        fields: Prisma.WriterHeadlineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterHeadlineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterHeadlineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          findFirst: {
            args: Prisma.WriterHeadlineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterHeadlineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          findMany: {
            args: Prisma.WriterHeadlineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>[]
          }
          create: {
            args: Prisma.WriterHeadlineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          createMany: {
            args: Prisma.WriterHeadlineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterHeadlineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>[]
          }
          delete: {
            args: Prisma.WriterHeadlineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          update: {
            args: Prisma.WriterHeadlineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          deleteMany: {
            args: Prisma.WriterHeadlineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterHeadlineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterHeadlineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>[]
          }
          upsert: {
            args: Prisma.WriterHeadlineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterHeadlinePayload>
          }
          aggregate: {
            args: Prisma.WriterHeadlineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterHeadline>
          }
          groupBy: {
            args: Prisma.WriterHeadlineGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterHeadlineGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterHeadlineCountArgs<ExtArgs>
            result: $Utils.Optional<WriterHeadlineCountAggregateOutputType> | number
          }
        }
      }
      WriterRun: {
        payload: Prisma.$WriterRunPayload<ExtArgs>
        fields: Prisma.WriterRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WriterRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WriterRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          findFirst: {
            args: Prisma.WriterRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WriterRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          findMany: {
            args: Prisma.WriterRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>[]
          }
          create: {
            args: Prisma.WriterRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          createMany: {
            args: Prisma.WriterRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WriterRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>[]
          }
          delete: {
            args: Prisma.WriterRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          update: {
            args: Prisma.WriterRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          deleteMany: {
            args: Prisma.WriterRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WriterRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WriterRunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>[]
          }
          upsert: {
            args: Prisma.WriterRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WriterRunPayload>
          }
          aggregate: {
            args: Prisma.WriterRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWriterRun>
          }
          groupBy: {
            args: Prisma.WriterRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<WriterRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.WriterRunCountArgs<ExtArgs>
            result: $Utils.Optional<WriterRunCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    post?: PostOmit
    postDay?: PostDayOmit
    comment?: CommentOmit
    job?: JobOmit
    developer?: DeveloperOmit
    service?: ServiceOmit
    product?: ProductOmit
    enquiry?: EnquiryOmit
    writerSettings?: WriterSettingsOmit
    writerKey?: WriterKeyOmit
    writerTopic?: WriterTopicOmit
    writerSource?: WriterSourceOmit
    writerHeadline?: WriterHeadlineOmit
    writerRun?: WriterRunOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    posts: number
    jobs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | UserCountOutputTypeCountPostsArgs
    jobs?: boolean | UserCountOutputTypeCountJobsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountJobsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobWhereInput
  }


  /**
   * Count Type PostCountOutputType
   */

  export type PostCountOutputType = {
    comments: number
    days: number
  }

  export type PostCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    comments?: boolean | PostCountOutputTypeCountCommentsArgs
    days?: boolean | PostCountOutputTypeCountDaysArgs
  }

  // Custom InputTypes
  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostCountOutputType
     */
    select?: PostCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentWhereInput
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountDaysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostDayWhereInput
  }


  /**
   * Count Type WriterTopicCountOutputType
   */

  export type WriterTopicCountOutputType = {
    sources: number
  }

  export type WriterTopicCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sources?: boolean | WriterTopicCountOutputTypeCountSourcesArgs
  }

  // Custom InputTypes
  /**
   * WriterTopicCountOutputType without action
   */
  export type WriterTopicCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopicCountOutputType
     */
    select?: WriterTopicCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WriterTopicCountOutputType without action
   */
  export type WriterTopicCountOutputTypeCountSourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterSourceWhereInput
  }


  /**
   * Count Type WriterSourceCountOutputType
   */

  export type WriterSourceCountOutputType = {
    headlines: number
  }

  export type WriterSourceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    headlines?: boolean | WriterSourceCountOutputTypeCountHeadlinesArgs
  }

  // Custom InputTypes
  /**
   * WriterSourceCountOutputType without action
   */
  export type WriterSourceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSourceCountOutputType
     */
    select?: WriterSourceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WriterSourceCountOutputType without action
   */
  export type WriterSourceCountOutputTypeCountHeadlinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterHeadlineWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    posts?: boolean | User$postsArgs<ExtArgs>
    jobs?: boolean | User$jobsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | User$postsArgs<ExtArgs>
    jobs?: boolean | User$jobsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      posts: Prisma.$PostPayload<ExtArgs>[]
      jobs: Prisma.$JobPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    posts<T extends User$postsArgs<ExtArgs> = {}>(args?: Subset<T, User$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    jobs<T extends User$jobsArgs<ExtArgs> = {}>(args?: Subset<T, User$jobsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.posts
   */
  export type User$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    cursor?: PostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * User.jobs
   */
  export type User$jobsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    where?: JobWhereInput
    orderBy?: JobOrderByWithRelationInput | JobOrderByWithRelationInput[]
    cursor?: JobWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JobScalarFieldEnum | JobScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Post
   */

  export type AggregatePost = {
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  export type PostAvgAggregateOutputType = {
    views: number | null
  }

  export type PostSumAggregateOutputType = {
    views: number | null
  }

  export type PostMinAggregateOutputType = {
    id: string | null
    title: string | null
    slug: string | null
    content: string | null
    excerpt: string | null
    coverImage: string | null
    category: string | null
    published: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
    views: number | null
  }

  export type PostMaxAggregateOutputType = {
    id: string | null
    title: string | null
    slug: string | null
    content: string | null
    excerpt: string | null
    coverImage: string | null
    category: string | null
    published: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    authorId: string | null
    views: number | null
  }

  export type PostCountAggregateOutputType = {
    id: number
    title: number
    slug: number
    content: number
    excerpt: number
    coverImage: number
    category: number
    published: number
    createdAt: number
    updatedAt: number
    authorId: number
    views: number
    _all: number
  }


  export type PostAvgAggregateInputType = {
    views?: true
  }

  export type PostSumAggregateInputType = {
    views?: true
  }

  export type PostMinAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    content?: true
    excerpt?: true
    coverImage?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
    views?: true
  }

  export type PostMaxAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    content?: true
    excerpt?: true
    coverImage?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
    views?: true
  }

  export type PostCountAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    content?: true
    excerpt?: true
    coverImage?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    authorId?: true
    views?: true
    _all?: true
  }

  export type PostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Post to aggregate.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Posts
    **/
    _count?: true | PostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PostMaxAggregateInputType
  }

  export type GetPostAggregateType<T extends PostAggregateArgs> = {
        [P in keyof T & keyof AggregatePost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePost[P]>
      : GetScalarType<T[P], AggregatePost[P]>
  }




  export type PostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
    orderBy?: PostOrderByWithAggregationInput | PostOrderByWithAggregationInput[]
    by: PostScalarFieldEnum[] | PostScalarFieldEnum
    having?: PostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PostCountAggregateInputType | true
    _avg?: PostAvgAggregateInputType
    _sum?: PostSumAggregateInputType
    _min?: PostMinAggregateInputType
    _max?: PostMaxAggregateInputType
  }

  export type PostGroupByOutputType = {
    id: string
    title: string
    slug: string
    content: string
    excerpt: string | null
    coverImage: string | null
    category: string | null
    published: boolean
    createdAt: Date
    updatedAt: Date
    authorId: string
    views: number
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  type GetPostGroupByPayload<T extends PostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PostGroupByOutputType[P]>
            : GetScalarType<T[P], PostGroupByOutputType[P]>
        }
      >
    >


  export type PostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    content?: boolean
    excerpt?: boolean
    coverImage?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    views?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
    comments?: boolean | Post$commentsArgs<ExtArgs>
    writerRun?: boolean | Post$writerRunArgs<ExtArgs>
    days?: boolean | Post$daysArgs<ExtArgs>
    _count?: boolean | PostCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    content?: boolean
    excerpt?: boolean
    coverImage?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    views?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    content?: boolean
    excerpt?: boolean
    coverImage?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    views?: boolean
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectScalar = {
    id?: boolean
    title?: boolean
    slug?: boolean
    content?: boolean
    excerpt?: boolean
    coverImage?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    authorId?: boolean
    views?: boolean
  }

  export type PostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "slug" | "content" | "excerpt" | "coverImage" | "category" | "published" | "createdAt" | "updatedAt" | "authorId" | "views", ExtArgs["result"]["post"]>
  export type PostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
    comments?: boolean | Post$commentsArgs<ExtArgs>
    writerRun?: boolean | Post$writerRunArgs<ExtArgs>
    days?: boolean | Post$daysArgs<ExtArgs>
    _count?: boolean | PostCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    author?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Post"
    objects: {
      author: Prisma.$UserPayload<ExtArgs>
      comments: Prisma.$CommentPayload<ExtArgs>[]
      writerRun: Prisma.$WriterRunPayload<ExtArgs> | null
      days: Prisma.$PostDayPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      slug: string
      content: string
      excerpt: string | null
      coverImage: string | null
      category: string | null
      published: boolean
      createdAt: Date
      updatedAt: Date
      authorId: string
      views: number
    }, ExtArgs["result"]["post"]>
    composites: {}
  }

  type PostGetPayload<S extends boolean | null | undefined | PostDefaultArgs> = $Result.GetResult<Prisma.$PostPayload, S>

  type PostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PostCountAggregateInputType | true
    }

  export interface PostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Post'], meta: { name: 'Post' } }
    /**
     * Find zero or one Post that matches the filter.
     * @param {PostFindUniqueArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PostFindUniqueArgs>(args: SelectSubset<T, PostFindUniqueArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Post that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PostFindUniqueOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PostFindUniqueOrThrowArgs>(args: SelectSubset<T, PostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PostFindFirstArgs>(args?: SelectSubset<T, PostFindFirstArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PostFindFirstOrThrowArgs>(args?: SelectSubset<T, PostFindFirstOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posts
     * const posts = await prisma.post.findMany()
     * 
     * // Get first 10 Posts
     * const posts = await prisma.post.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const postWithIdOnly = await prisma.post.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PostFindManyArgs>(args?: SelectSubset<T, PostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Post.
     * @param {PostCreateArgs} args - Arguments to create a Post.
     * @example
     * // Create one Post
     * const Post = await prisma.post.create({
     *   data: {
     *     // ... data to create a Post
     *   }
     * })
     * 
     */
    create<T extends PostCreateArgs>(args: SelectSubset<T, PostCreateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posts.
     * @param {PostCreateManyArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PostCreateManyArgs>(args?: SelectSubset<T, PostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Posts and returns the data saved in the database.
     * @param {PostCreateManyAndReturnArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PostCreateManyAndReturnArgs>(args?: SelectSubset<T, PostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Post.
     * @param {PostDeleteArgs} args - Arguments to delete one Post.
     * @example
     * // Delete one Post
     * const Post = await prisma.post.delete({
     *   where: {
     *     // ... filter to delete one Post
     *   }
     * })
     * 
     */
    delete<T extends PostDeleteArgs>(args: SelectSubset<T, PostDeleteArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Post.
     * @param {PostUpdateArgs} args - Arguments to update one Post.
     * @example
     * // Update one Post
     * const post = await prisma.post.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PostUpdateArgs>(args: SelectSubset<T, PostUpdateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posts.
     * @param {PostDeleteManyArgs} args - Arguments to filter Posts to delete.
     * @example
     * // Delete a few Posts
     * const { count } = await prisma.post.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PostDeleteManyArgs>(args?: SelectSubset<T, PostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PostUpdateManyArgs>(args: SelectSubset<T, PostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts and returns the data updated in the database.
     * @param {PostUpdateManyAndReturnArgs} args - Arguments to update many Posts.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PostUpdateManyAndReturnArgs>(args: SelectSubset<T, PostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Post.
     * @param {PostUpsertArgs} args - Arguments to update or create a Post.
     * @example
     * // Update or create a Post
     * const post = await prisma.post.upsert({
     *   create: {
     *     // ... data to create a Post
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Post we want to update
     *   }
     * })
     */
    upsert<T extends PostUpsertArgs>(args: SelectSubset<T, PostUpsertArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostCountArgs} args - Arguments to filter Posts to count.
     * @example
     * // Count the number of Posts
     * const count = await prisma.post.count({
     *   where: {
     *     // ... the filter for the Posts we want to count
     *   }
     * })
    **/
    count<T extends PostCountArgs>(
      args?: Subset<T, PostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PostAggregateArgs>(args: Subset<T, PostAggregateArgs>): Prisma.PrismaPromise<GetPostAggregateType<T>>

    /**
     * Group by Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PostGroupByArgs['orderBy'] }
        : { orderBy?: PostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Post model
   */
  readonly fields: PostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Post.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    author<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    comments<T extends Post$commentsArgs<ExtArgs> = {}>(args?: Subset<T, Post$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    writerRun<T extends Post$writerRunArgs<ExtArgs> = {}>(args?: Subset<T, Post$writerRunArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    days<T extends Post$daysArgs<ExtArgs> = {}>(args?: Subset<T, Post$daysArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Post model
   */
  interface PostFieldRefs {
    readonly id: FieldRef<"Post", 'String'>
    readonly title: FieldRef<"Post", 'String'>
    readonly slug: FieldRef<"Post", 'String'>
    readonly content: FieldRef<"Post", 'String'>
    readonly excerpt: FieldRef<"Post", 'String'>
    readonly coverImage: FieldRef<"Post", 'String'>
    readonly category: FieldRef<"Post", 'String'>
    readonly published: FieldRef<"Post", 'Boolean'>
    readonly createdAt: FieldRef<"Post", 'DateTime'>
    readonly updatedAt: FieldRef<"Post", 'DateTime'>
    readonly authorId: FieldRef<"Post", 'String'>
    readonly views: FieldRef<"Post", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Post findUnique
   */
  export type PostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findUniqueOrThrow
   */
  export type PostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findFirst
   */
  export type PostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findFirstOrThrow
   */
  export type PostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findMany
   */
  export type PostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Posts to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post create
   */
  export type PostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to create a Post.
     */
    data: XOR<PostCreateInput, PostUncheckedCreateInput>
  }

  /**
   * Post createMany
   */
  export type PostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Post createManyAndReturn
   */
  export type PostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post update
   */
  export type PostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to update a Post.
     */
    data: XOR<PostUpdateInput, PostUncheckedUpdateInput>
    /**
     * Choose, which Post to update.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post updateMany
   */
  export type PostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
  }

  /**
   * Post updateManyAndReturn
   */
  export type PostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post upsert
   */
  export type PostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The filter to search for the Post to update in case it exists.
     */
    where: PostWhereUniqueInput
    /**
     * In case the Post found by the `where` argument doesn't exist, create a new Post with this data.
     */
    create: XOR<PostCreateInput, PostUncheckedCreateInput>
    /**
     * In case the Post was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PostUpdateInput, PostUncheckedUpdateInput>
  }

  /**
   * Post delete
   */
  export type PostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter which Post to delete.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post deleteMany
   */
  export type PostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Posts to delete
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to delete.
     */
    limit?: number
  }

  /**
   * Post.comments
   */
  export type Post$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    where?: CommentWhereInput
    orderBy?: CommentOrderByWithRelationInput | CommentOrderByWithRelationInput[]
    cursor?: CommentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * Post.writerRun
   */
  export type Post$writerRunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    where?: WriterRunWhereInput
  }

  /**
   * Post.days
   */
  export type Post$daysArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    where?: PostDayWhereInput
    orderBy?: PostDayOrderByWithRelationInput | PostDayOrderByWithRelationInput[]
    cursor?: PostDayWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostDayScalarFieldEnum | PostDayScalarFieldEnum[]
  }

  /**
   * Post without action
   */
  export type PostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
  }


  /**
   * Model PostDay
   */

  export type AggregatePostDay = {
    _count: PostDayCountAggregateOutputType | null
    _avg: PostDayAvgAggregateOutputType | null
    _sum: PostDaySumAggregateOutputType | null
    _min: PostDayMinAggregateOutputType | null
    _max: PostDayMaxAggregateOutputType | null
  }

  export type PostDayAvgAggregateOutputType = {
    views: number | null
  }

  export type PostDaySumAggregateOutputType = {
    views: number | null
  }

  export type PostDayMinAggregateOutputType = {
    postId: string | null
    day: Date | null
    views: number | null
  }

  export type PostDayMaxAggregateOutputType = {
    postId: string | null
    day: Date | null
    views: number | null
  }

  export type PostDayCountAggregateOutputType = {
    postId: number
    day: number
    views: number
    _all: number
  }


  export type PostDayAvgAggregateInputType = {
    views?: true
  }

  export type PostDaySumAggregateInputType = {
    views?: true
  }

  export type PostDayMinAggregateInputType = {
    postId?: true
    day?: true
    views?: true
  }

  export type PostDayMaxAggregateInputType = {
    postId?: true
    day?: true
    views?: true
  }

  export type PostDayCountAggregateInputType = {
    postId?: true
    day?: true
    views?: true
    _all?: true
  }

  export type PostDayAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PostDay to aggregate.
     */
    where?: PostDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PostDays to fetch.
     */
    orderBy?: PostDayOrderByWithRelationInput | PostDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PostDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PostDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PostDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PostDays
    **/
    _count?: true | PostDayCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PostDayAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PostDaySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PostDayMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PostDayMaxAggregateInputType
  }

  export type GetPostDayAggregateType<T extends PostDayAggregateArgs> = {
        [P in keyof T & keyof AggregatePostDay]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePostDay[P]>
      : GetScalarType<T[P], AggregatePostDay[P]>
  }




  export type PostDayGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostDayWhereInput
    orderBy?: PostDayOrderByWithAggregationInput | PostDayOrderByWithAggregationInput[]
    by: PostDayScalarFieldEnum[] | PostDayScalarFieldEnum
    having?: PostDayScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PostDayCountAggregateInputType | true
    _avg?: PostDayAvgAggregateInputType
    _sum?: PostDaySumAggregateInputType
    _min?: PostDayMinAggregateInputType
    _max?: PostDayMaxAggregateInputType
  }

  export type PostDayGroupByOutputType = {
    postId: string
    day: Date
    views: number
    _count: PostDayCountAggregateOutputType | null
    _avg: PostDayAvgAggregateOutputType | null
    _sum: PostDaySumAggregateOutputType | null
    _min: PostDayMinAggregateOutputType | null
    _max: PostDayMaxAggregateOutputType | null
  }

  type GetPostDayGroupByPayload<T extends PostDayGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PostDayGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PostDayGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PostDayGroupByOutputType[P]>
            : GetScalarType<T[P], PostDayGroupByOutputType[P]>
        }
      >
    >


  export type PostDaySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    day?: boolean
    views?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["postDay"]>

  export type PostDaySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    day?: boolean
    views?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["postDay"]>

  export type PostDaySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    day?: boolean
    views?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["postDay"]>

  export type PostDaySelectScalar = {
    postId?: boolean
    day?: boolean
    views?: boolean
  }

  export type PostDayOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"postId" | "day" | "views", ExtArgs["result"]["postDay"]>
  export type PostDayInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type PostDayIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type PostDayIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }

  export type $PostDayPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PostDay"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      postId: string
      day: Date
      views: number
    }, ExtArgs["result"]["postDay"]>
    composites: {}
  }

  type PostDayGetPayload<S extends boolean | null | undefined | PostDayDefaultArgs> = $Result.GetResult<Prisma.$PostDayPayload, S>

  type PostDayCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PostDayFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PostDayCountAggregateInputType | true
    }

  export interface PostDayDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PostDay'], meta: { name: 'PostDay' } }
    /**
     * Find zero or one PostDay that matches the filter.
     * @param {PostDayFindUniqueArgs} args - Arguments to find a PostDay
     * @example
     * // Get one PostDay
     * const postDay = await prisma.postDay.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PostDayFindUniqueArgs>(args: SelectSubset<T, PostDayFindUniqueArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PostDay that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PostDayFindUniqueOrThrowArgs} args - Arguments to find a PostDay
     * @example
     * // Get one PostDay
     * const postDay = await prisma.postDay.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PostDayFindUniqueOrThrowArgs>(args: SelectSubset<T, PostDayFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PostDay that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayFindFirstArgs} args - Arguments to find a PostDay
     * @example
     * // Get one PostDay
     * const postDay = await prisma.postDay.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PostDayFindFirstArgs>(args?: SelectSubset<T, PostDayFindFirstArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PostDay that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayFindFirstOrThrowArgs} args - Arguments to find a PostDay
     * @example
     * // Get one PostDay
     * const postDay = await prisma.postDay.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PostDayFindFirstOrThrowArgs>(args?: SelectSubset<T, PostDayFindFirstOrThrowArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PostDays that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PostDays
     * const postDays = await prisma.postDay.findMany()
     * 
     * // Get first 10 PostDays
     * const postDays = await prisma.postDay.findMany({ take: 10 })
     * 
     * // Only select the `postId`
     * const postDayWithPostIdOnly = await prisma.postDay.findMany({ select: { postId: true } })
     * 
     */
    findMany<T extends PostDayFindManyArgs>(args?: SelectSubset<T, PostDayFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PostDay.
     * @param {PostDayCreateArgs} args - Arguments to create a PostDay.
     * @example
     * // Create one PostDay
     * const PostDay = await prisma.postDay.create({
     *   data: {
     *     // ... data to create a PostDay
     *   }
     * })
     * 
     */
    create<T extends PostDayCreateArgs>(args: SelectSubset<T, PostDayCreateArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PostDays.
     * @param {PostDayCreateManyArgs} args - Arguments to create many PostDays.
     * @example
     * // Create many PostDays
     * const postDay = await prisma.postDay.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PostDayCreateManyArgs>(args?: SelectSubset<T, PostDayCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PostDays and returns the data saved in the database.
     * @param {PostDayCreateManyAndReturnArgs} args - Arguments to create many PostDays.
     * @example
     * // Create many PostDays
     * const postDay = await prisma.postDay.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PostDays and only return the `postId`
     * const postDayWithPostIdOnly = await prisma.postDay.createManyAndReturn({
     *   select: { postId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PostDayCreateManyAndReturnArgs>(args?: SelectSubset<T, PostDayCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PostDay.
     * @param {PostDayDeleteArgs} args - Arguments to delete one PostDay.
     * @example
     * // Delete one PostDay
     * const PostDay = await prisma.postDay.delete({
     *   where: {
     *     // ... filter to delete one PostDay
     *   }
     * })
     * 
     */
    delete<T extends PostDayDeleteArgs>(args: SelectSubset<T, PostDayDeleteArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PostDay.
     * @param {PostDayUpdateArgs} args - Arguments to update one PostDay.
     * @example
     * // Update one PostDay
     * const postDay = await prisma.postDay.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PostDayUpdateArgs>(args: SelectSubset<T, PostDayUpdateArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PostDays.
     * @param {PostDayDeleteManyArgs} args - Arguments to filter PostDays to delete.
     * @example
     * // Delete a few PostDays
     * const { count } = await prisma.postDay.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PostDayDeleteManyArgs>(args?: SelectSubset<T, PostDayDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PostDays.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PostDays
     * const postDay = await prisma.postDay.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PostDayUpdateManyArgs>(args: SelectSubset<T, PostDayUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PostDays and returns the data updated in the database.
     * @param {PostDayUpdateManyAndReturnArgs} args - Arguments to update many PostDays.
     * @example
     * // Update many PostDays
     * const postDay = await prisma.postDay.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PostDays and only return the `postId`
     * const postDayWithPostIdOnly = await prisma.postDay.updateManyAndReturn({
     *   select: { postId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PostDayUpdateManyAndReturnArgs>(args: SelectSubset<T, PostDayUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PostDay.
     * @param {PostDayUpsertArgs} args - Arguments to update or create a PostDay.
     * @example
     * // Update or create a PostDay
     * const postDay = await prisma.postDay.upsert({
     *   create: {
     *     // ... data to create a PostDay
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PostDay we want to update
     *   }
     * })
     */
    upsert<T extends PostDayUpsertArgs>(args: SelectSubset<T, PostDayUpsertArgs<ExtArgs>>): Prisma__PostDayClient<$Result.GetResult<Prisma.$PostDayPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PostDays.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayCountArgs} args - Arguments to filter PostDays to count.
     * @example
     * // Count the number of PostDays
     * const count = await prisma.postDay.count({
     *   where: {
     *     // ... the filter for the PostDays we want to count
     *   }
     * })
    **/
    count<T extends PostDayCountArgs>(
      args?: Subset<T, PostDayCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PostDayCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PostDay.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PostDayAggregateArgs>(args: Subset<T, PostDayAggregateArgs>): Prisma.PrismaPromise<GetPostDayAggregateType<T>>

    /**
     * Group by PostDay.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostDayGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PostDayGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PostDayGroupByArgs['orderBy'] }
        : { orderBy?: PostDayGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PostDayGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostDayGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PostDay model
   */
  readonly fields: PostDayFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PostDay.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PostDayClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PostDay model
   */
  interface PostDayFieldRefs {
    readonly postId: FieldRef<"PostDay", 'String'>
    readonly day: FieldRef<"PostDay", 'DateTime'>
    readonly views: FieldRef<"PostDay", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PostDay findUnique
   */
  export type PostDayFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter, which PostDay to fetch.
     */
    where: PostDayWhereUniqueInput
  }

  /**
   * PostDay findUniqueOrThrow
   */
  export type PostDayFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter, which PostDay to fetch.
     */
    where: PostDayWhereUniqueInput
  }

  /**
   * PostDay findFirst
   */
  export type PostDayFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter, which PostDay to fetch.
     */
    where?: PostDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PostDays to fetch.
     */
    orderBy?: PostDayOrderByWithRelationInput | PostDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PostDays.
     */
    cursor?: PostDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PostDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PostDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PostDays.
     */
    distinct?: PostDayScalarFieldEnum | PostDayScalarFieldEnum[]
  }

  /**
   * PostDay findFirstOrThrow
   */
  export type PostDayFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter, which PostDay to fetch.
     */
    where?: PostDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PostDays to fetch.
     */
    orderBy?: PostDayOrderByWithRelationInput | PostDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PostDays.
     */
    cursor?: PostDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PostDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PostDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PostDays.
     */
    distinct?: PostDayScalarFieldEnum | PostDayScalarFieldEnum[]
  }

  /**
   * PostDay findMany
   */
  export type PostDayFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter, which PostDays to fetch.
     */
    where?: PostDayWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PostDays to fetch.
     */
    orderBy?: PostDayOrderByWithRelationInput | PostDayOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PostDays.
     */
    cursor?: PostDayWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PostDays from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PostDays.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PostDays.
     */
    distinct?: PostDayScalarFieldEnum | PostDayScalarFieldEnum[]
  }

  /**
   * PostDay create
   */
  export type PostDayCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * The data needed to create a PostDay.
     */
    data: XOR<PostDayCreateInput, PostDayUncheckedCreateInput>
  }

  /**
   * PostDay createMany
   */
  export type PostDayCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PostDays.
     */
    data: PostDayCreateManyInput | PostDayCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PostDay createManyAndReturn
   */
  export type PostDayCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * The data used to create many PostDays.
     */
    data: PostDayCreateManyInput | PostDayCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PostDay update
   */
  export type PostDayUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * The data needed to update a PostDay.
     */
    data: XOR<PostDayUpdateInput, PostDayUncheckedUpdateInput>
    /**
     * Choose, which PostDay to update.
     */
    where: PostDayWhereUniqueInput
  }

  /**
   * PostDay updateMany
   */
  export type PostDayUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PostDays.
     */
    data: XOR<PostDayUpdateManyMutationInput, PostDayUncheckedUpdateManyInput>
    /**
     * Filter which PostDays to update
     */
    where?: PostDayWhereInput
    /**
     * Limit how many PostDays to update.
     */
    limit?: number
  }

  /**
   * PostDay updateManyAndReturn
   */
  export type PostDayUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * The data used to update PostDays.
     */
    data: XOR<PostDayUpdateManyMutationInput, PostDayUncheckedUpdateManyInput>
    /**
     * Filter which PostDays to update
     */
    where?: PostDayWhereInput
    /**
     * Limit how many PostDays to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PostDay upsert
   */
  export type PostDayUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * The filter to search for the PostDay to update in case it exists.
     */
    where: PostDayWhereUniqueInput
    /**
     * In case the PostDay found by the `where` argument doesn't exist, create a new PostDay with this data.
     */
    create: XOR<PostDayCreateInput, PostDayUncheckedCreateInput>
    /**
     * In case the PostDay was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PostDayUpdateInput, PostDayUncheckedUpdateInput>
  }

  /**
   * PostDay delete
   */
  export type PostDayDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
    /**
     * Filter which PostDay to delete.
     */
    where: PostDayWhereUniqueInput
  }

  /**
   * PostDay deleteMany
   */
  export type PostDayDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PostDays to delete
     */
    where?: PostDayWhereInput
    /**
     * Limit how many PostDays to delete.
     */
    limit?: number
  }

  /**
   * PostDay without action
   */
  export type PostDayDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostDay
     */
    select?: PostDaySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PostDay
     */
    omit?: PostDayOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostDayInclude<ExtArgs> | null
  }


  /**
   * Model Comment
   */

  export type AggregateComment = {
    _count: CommentCountAggregateOutputType | null
    _min: CommentMinAggregateOutputType | null
    _max: CommentMaxAggregateOutputType | null
  }

  export type CommentMinAggregateOutputType = {
    id: string | null
    content: string | null
    name: string | null
    email: string | null
    isHidden: boolean | null
    createdAt: Date | null
    postId: string | null
  }

  export type CommentMaxAggregateOutputType = {
    id: string | null
    content: string | null
    name: string | null
    email: string | null
    isHidden: boolean | null
    createdAt: Date | null
    postId: string | null
  }

  export type CommentCountAggregateOutputType = {
    id: number
    content: number
    name: number
    email: number
    isHidden: number
    createdAt: number
    postId: number
    _all: number
  }


  export type CommentMinAggregateInputType = {
    id?: true
    content?: true
    name?: true
    email?: true
    isHidden?: true
    createdAt?: true
    postId?: true
  }

  export type CommentMaxAggregateInputType = {
    id?: true
    content?: true
    name?: true
    email?: true
    isHidden?: true
    createdAt?: true
    postId?: true
  }

  export type CommentCountAggregateInputType = {
    id?: true
    content?: true
    name?: true
    email?: true
    isHidden?: true
    createdAt?: true
    postId?: true
    _all?: true
  }

  export type CommentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Comment to aggregate.
     */
    where?: CommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Comments to fetch.
     */
    orderBy?: CommentOrderByWithRelationInput | CommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Comments
    **/
    _count?: true | CommentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommentMaxAggregateInputType
  }

  export type GetCommentAggregateType<T extends CommentAggregateArgs> = {
        [P in keyof T & keyof AggregateComment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateComment[P]>
      : GetScalarType<T[P], AggregateComment[P]>
  }




  export type CommentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentWhereInput
    orderBy?: CommentOrderByWithAggregationInput | CommentOrderByWithAggregationInput[]
    by: CommentScalarFieldEnum[] | CommentScalarFieldEnum
    having?: CommentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommentCountAggregateInputType | true
    _min?: CommentMinAggregateInputType
    _max?: CommentMaxAggregateInputType
  }

  export type CommentGroupByOutputType = {
    id: string
    content: string
    name: string | null
    email: string | null
    isHidden: boolean
    createdAt: Date
    postId: string
    _count: CommentCountAggregateOutputType | null
    _min: CommentMinAggregateOutputType | null
    _max: CommentMaxAggregateOutputType | null
  }

  type GetCommentGroupByPayload<T extends CommentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommentGroupByOutputType[P]>
            : GetScalarType<T[P], CommentGroupByOutputType[P]>
        }
      >
    >


  export type CommentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    name?: boolean
    email?: boolean
    isHidden?: boolean
    createdAt?: boolean
    postId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comment"]>

  export type CommentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    name?: boolean
    email?: boolean
    isHidden?: boolean
    createdAt?: boolean
    postId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comment"]>

  export type CommentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    name?: boolean
    email?: boolean
    isHidden?: boolean
    createdAt?: boolean
    postId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comment"]>

  export type CommentSelectScalar = {
    id?: boolean
    content?: boolean
    name?: boolean
    email?: boolean
    isHidden?: boolean
    createdAt?: boolean
    postId?: boolean
  }

  export type CommentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "content" | "name" | "email" | "isHidden" | "createdAt" | "postId", ExtArgs["result"]["comment"]>
  export type CommentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type CommentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type CommentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }

  export type $CommentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Comment"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      content: string
      name: string | null
      email: string | null
      isHidden: boolean
      createdAt: Date
      postId: string
    }, ExtArgs["result"]["comment"]>
    composites: {}
  }

  type CommentGetPayload<S extends boolean | null | undefined | CommentDefaultArgs> = $Result.GetResult<Prisma.$CommentPayload, S>

  type CommentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CommentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommentCountAggregateInputType | true
    }

  export interface CommentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Comment'], meta: { name: 'Comment' } }
    /**
     * Find zero or one Comment that matches the filter.
     * @param {CommentFindUniqueArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommentFindUniqueArgs>(args: SelectSubset<T, CommentFindUniqueArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Comment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CommentFindUniqueOrThrowArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommentFindUniqueOrThrowArgs>(args: SelectSubset<T, CommentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentFindFirstArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommentFindFirstArgs>(args?: SelectSubset<T, CommentFindFirstArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentFindFirstOrThrowArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommentFindFirstOrThrowArgs>(args?: SelectSubset<T, CommentFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Comments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Comments
     * const comments = await prisma.comment.findMany()
     * 
     * // Get first 10 Comments
     * const comments = await prisma.comment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commentWithIdOnly = await prisma.comment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommentFindManyArgs>(args?: SelectSubset<T, CommentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Comment.
     * @param {CommentCreateArgs} args - Arguments to create a Comment.
     * @example
     * // Create one Comment
     * const Comment = await prisma.comment.create({
     *   data: {
     *     // ... data to create a Comment
     *   }
     * })
     * 
     */
    create<T extends CommentCreateArgs>(args: SelectSubset<T, CommentCreateArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Comments.
     * @param {CommentCreateManyArgs} args - Arguments to create many Comments.
     * @example
     * // Create many Comments
     * const comment = await prisma.comment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommentCreateManyArgs>(args?: SelectSubset<T, CommentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Comments and returns the data saved in the database.
     * @param {CommentCreateManyAndReturnArgs} args - Arguments to create many Comments.
     * @example
     * // Create many Comments
     * const comment = await prisma.comment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Comments and only return the `id`
     * const commentWithIdOnly = await prisma.comment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommentCreateManyAndReturnArgs>(args?: SelectSubset<T, CommentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Comment.
     * @param {CommentDeleteArgs} args - Arguments to delete one Comment.
     * @example
     * // Delete one Comment
     * const Comment = await prisma.comment.delete({
     *   where: {
     *     // ... filter to delete one Comment
     *   }
     * })
     * 
     */
    delete<T extends CommentDeleteArgs>(args: SelectSubset<T, CommentDeleteArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Comment.
     * @param {CommentUpdateArgs} args - Arguments to update one Comment.
     * @example
     * // Update one Comment
     * const comment = await prisma.comment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommentUpdateArgs>(args: SelectSubset<T, CommentUpdateArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Comments.
     * @param {CommentDeleteManyArgs} args - Arguments to filter Comments to delete.
     * @example
     * // Delete a few Comments
     * const { count } = await prisma.comment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommentDeleteManyArgs>(args?: SelectSubset<T, CommentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Comments
     * const comment = await prisma.comment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommentUpdateManyArgs>(args: SelectSubset<T, CommentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Comments and returns the data updated in the database.
     * @param {CommentUpdateManyAndReturnArgs} args - Arguments to update many Comments.
     * @example
     * // Update many Comments
     * const comment = await prisma.comment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Comments and only return the `id`
     * const commentWithIdOnly = await prisma.comment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CommentUpdateManyAndReturnArgs>(args: SelectSubset<T, CommentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Comment.
     * @param {CommentUpsertArgs} args - Arguments to update or create a Comment.
     * @example
     * // Update or create a Comment
     * const comment = await prisma.comment.upsert({
     *   create: {
     *     // ... data to create a Comment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Comment we want to update
     *   }
     * })
     */
    upsert<T extends CommentUpsertArgs>(args: SelectSubset<T, CommentUpsertArgs<ExtArgs>>): Prisma__CommentClient<$Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentCountArgs} args - Arguments to filter Comments to count.
     * @example
     * // Count the number of Comments
     * const count = await prisma.comment.count({
     *   where: {
     *     // ... the filter for the Comments we want to count
     *   }
     * })
    **/
    count<T extends CommentCountArgs>(
      args?: Subset<T, CommentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Comment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CommentAggregateArgs>(args: Subset<T, CommentAggregateArgs>): Prisma.PrismaPromise<GetCommentAggregateType<T>>

    /**
     * Group by Comment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CommentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommentGroupByArgs['orderBy'] }
        : { orderBy?: CommentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CommentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Comment model
   */
  readonly fields: CommentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Comment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Comment model
   */
  interface CommentFieldRefs {
    readonly id: FieldRef<"Comment", 'String'>
    readonly content: FieldRef<"Comment", 'String'>
    readonly name: FieldRef<"Comment", 'String'>
    readonly email: FieldRef<"Comment", 'String'>
    readonly isHidden: FieldRef<"Comment", 'Boolean'>
    readonly createdAt: FieldRef<"Comment", 'DateTime'>
    readonly postId: FieldRef<"Comment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Comment findUnique
   */
  export type CommentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter, which Comment to fetch.
     */
    where: CommentWhereUniqueInput
  }

  /**
   * Comment findUniqueOrThrow
   */
  export type CommentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter, which Comment to fetch.
     */
    where: CommentWhereUniqueInput
  }

  /**
   * Comment findFirst
   */
  export type CommentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter, which Comment to fetch.
     */
    where?: CommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Comments to fetch.
     */
    orderBy?: CommentOrderByWithRelationInput | CommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Comments.
     */
    cursor?: CommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Comments.
     */
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * Comment findFirstOrThrow
   */
  export type CommentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter, which Comment to fetch.
     */
    where?: CommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Comments to fetch.
     */
    orderBy?: CommentOrderByWithRelationInput | CommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Comments.
     */
    cursor?: CommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Comments.
     */
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * Comment findMany
   */
  export type CommentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter, which Comments to fetch.
     */
    where?: CommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Comments to fetch.
     */
    orderBy?: CommentOrderByWithRelationInput | CommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Comments.
     */
    cursor?: CommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Comments.
     */
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * Comment create
   */
  export type CommentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * The data needed to create a Comment.
     */
    data: XOR<CommentCreateInput, CommentUncheckedCreateInput>
  }

  /**
   * Comment createMany
   */
  export type CommentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Comments.
     */
    data: CommentCreateManyInput | CommentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Comment createManyAndReturn
   */
  export type CommentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * The data used to create many Comments.
     */
    data: CommentCreateManyInput | CommentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Comment update
   */
  export type CommentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * The data needed to update a Comment.
     */
    data: XOR<CommentUpdateInput, CommentUncheckedUpdateInput>
    /**
     * Choose, which Comment to update.
     */
    where: CommentWhereUniqueInput
  }

  /**
   * Comment updateMany
   */
  export type CommentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Comments.
     */
    data: XOR<CommentUpdateManyMutationInput, CommentUncheckedUpdateManyInput>
    /**
     * Filter which Comments to update
     */
    where?: CommentWhereInput
    /**
     * Limit how many Comments to update.
     */
    limit?: number
  }

  /**
   * Comment updateManyAndReturn
   */
  export type CommentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * The data used to update Comments.
     */
    data: XOR<CommentUpdateManyMutationInput, CommentUncheckedUpdateManyInput>
    /**
     * Filter which Comments to update
     */
    where?: CommentWhereInput
    /**
     * Limit how many Comments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Comment upsert
   */
  export type CommentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * The filter to search for the Comment to update in case it exists.
     */
    where: CommentWhereUniqueInput
    /**
     * In case the Comment found by the `where` argument doesn't exist, create a new Comment with this data.
     */
    create: XOR<CommentCreateInput, CommentUncheckedCreateInput>
    /**
     * In case the Comment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommentUpdateInput, CommentUncheckedUpdateInput>
  }

  /**
   * Comment delete
   */
  export type CommentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
    /**
     * Filter which Comment to delete.
     */
    where: CommentWhereUniqueInput
  }

  /**
   * Comment deleteMany
   */
  export type CommentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Comments to delete
     */
    where?: CommentWhereInput
    /**
     * Limit how many Comments to delete.
     */
    limit?: number
  }

  /**
   * Comment without action
   */
  export type CommentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: CommentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Comment
     */
    omit?: CommentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentInclude<ExtArgs> | null
  }


  /**
   * Model Job
   */

  export type AggregateJob = {
    _count: JobCountAggregateOutputType | null
    _min: JobMinAggregateOutputType | null
    _max: JobMaxAggregateOutputType | null
  }

  export type JobMinAggregateOutputType = {
    id: string | null
    title: string | null
    slug: string | null
    company: string | null
    location: string | null
    type: string | null
    salary: string | null
    description: string | null
    applyUrl: string | null
    category: string | null
    published: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    postedById: string | null
  }

  export type JobMaxAggregateOutputType = {
    id: string | null
    title: string | null
    slug: string | null
    company: string | null
    location: string | null
    type: string | null
    salary: string | null
    description: string | null
    applyUrl: string | null
    category: string | null
    published: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    postedById: string | null
  }

  export type JobCountAggregateOutputType = {
    id: number
    title: number
    slug: number
    company: number
    location: number
    type: number
    salary: number
    description: number
    applyUrl: number
    category: number
    published: number
    createdAt: number
    updatedAt: number
    postedById: number
    _all: number
  }


  export type JobMinAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    company?: true
    location?: true
    type?: true
    salary?: true
    description?: true
    applyUrl?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    postedById?: true
  }

  export type JobMaxAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    company?: true
    location?: true
    type?: true
    salary?: true
    description?: true
    applyUrl?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    postedById?: true
  }

  export type JobCountAggregateInputType = {
    id?: true
    title?: true
    slug?: true
    company?: true
    location?: true
    type?: true
    salary?: true
    description?: true
    applyUrl?: true
    category?: true
    published?: true
    createdAt?: true
    updatedAt?: true
    postedById?: true
    _all?: true
  }

  export type JobAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Job to aggregate.
     */
    where?: JobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jobs to fetch.
     */
    orderBy?: JobOrderByWithRelationInput | JobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Jobs
    **/
    _count?: true | JobCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobMaxAggregateInputType
  }

  export type GetJobAggregateType<T extends JobAggregateArgs> = {
        [P in keyof T & keyof AggregateJob]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJob[P]>
      : GetScalarType<T[P], AggregateJob[P]>
  }




  export type JobGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobWhereInput
    orderBy?: JobOrderByWithAggregationInput | JobOrderByWithAggregationInput[]
    by: JobScalarFieldEnum[] | JobScalarFieldEnum
    having?: JobScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobCountAggregateInputType | true
    _min?: JobMinAggregateInputType
    _max?: JobMaxAggregateInputType
  }

  export type JobGroupByOutputType = {
    id: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary: string | null
    description: string
    applyUrl: string
    category: string | null
    published: boolean
    createdAt: Date
    updatedAt: Date
    postedById: string
    _count: JobCountAggregateOutputType | null
    _min: JobMinAggregateOutputType | null
    _max: JobMaxAggregateOutputType | null
  }

  type GetJobGroupByPayload<T extends JobGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobGroupByOutputType[P]>
            : GetScalarType<T[P], JobGroupByOutputType[P]>
        }
      >
    >


  export type JobSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    company?: boolean
    location?: boolean
    type?: boolean
    salary?: boolean
    description?: boolean
    applyUrl?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    postedById?: boolean
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job"]>

  export type JobSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    company?: boolean
    location?: boolean
    type?: boolean
    salary?: boolean
    description?: boolean
    applyUrl?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    postedById?: boolean
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job"]>

  export type JobSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    slug?: boolean
    company?: boolean
    location?: boolean
    type?: boolean
    salary?: boolean
    description?: boolean
    applyUrl?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    postedById?: boolean
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job"]>

  export type JobSelectScalar = {
    id?: boolean
    title?: boolean
    slug?: boolean
    company?: boolean
    location?: boolean
    type?: boolean
    salary?: boolean
    description?: boolean
    applyUrl?: boolean
    category?: boolean
    published?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    postedById?: boolean
  }

  export type JobOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "slug" | "company" | "location" | "type" | "salary" | "description" | "applyUrl" | "category" | "published" | "createdAt" | "updatedAt" | "postedById", ExtArgs["result"]["job"]>
  export type JobInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type JobIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type JobIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    postedBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $JobPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Job"
    objects: {
      postedBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      slug: string
      company: string
      location: string
      type: string
      salary: string | null
      description: string
      applyUrl: string
      category: string | null
      published: boolean
      createdAt: Date
      updatedAt: Date
      postedById: string
    }, ExtArgs["result"]["job"]>
    composites: {}
  }

  type JobGetPayload<S extends boolean | null | undefined | JobDefaultArgs> = $Result.GetResult<Prisma.$JobPayload, S>

  type JobCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobCountAggregateInputType | true
    }

  export interface JobDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Job'], meta: { name: 'Job' } }
    /**
     * Find zero or one Job that matches the filter.
     * @param {JobFindUniqueArgs} args - Arguments to find a Job
     * @example
     * // Get one Job
     * const job = await prisma.job.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobFindUniqueArgs>(args: SelectSubset<T, JobFindUniqueArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Job that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobFindUniqueOrThrowArgs} args - Arguments to find a Job
     * @example
     * // Get one Job
     * const job = await prisma.job.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobFindUniqueOrThrowArgs>(args: SelectSubset<T, JobFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Job that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobFindFirstArgs} args - Arguments to find a Job
     * @example
     * // Get one Job
     * const job = await prisma.job.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobFindFirstArgs>(args?: SelectSubset<T, JobFindFirstArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Job that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobFindFirstOrThrowArgs} args - Arguments to find a Job
     * @example
     * // Get one Job
     * const job = await prisma.job.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobFindFirstOrThrowArgs>(args?: SelectSubset<T, JobFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Jobs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Jobs
     * const jobs = await prisma.job.findMany()
     * 
     * // Get first 10 Jobs
     * const jobs = await prisma.job.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jobWithIdOnly = await prisma.job.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JobFindManyArgs>(args?: SelectSubset<T, JobFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Job.
     * @param {JobCreateArgs} args - Arguments to create a Job.
     * @example
     * // Create one Job
     * const Job = await prisma.job.create({
     *   data: {
     *     // ... data to create a Job
     *   }
     * })
     * 
     */
    create<T extends JobCreateArgs>(args: SelectSubset<T, JobCreateArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Jobs.
     * @param {JobCreateManyArgs} args - Arguments to create many Jobs.
     * @example
     * // Create many Jobs
     * const job = await prisma.job.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobCreateManyArgs>(args?: SelectSubset<T, JobCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Jobs and returns the data saved in the database.
     * @param {JobCreateManyAndReturnArgs} args - Arguments to create many Jobs.
     * @example
     * // Create many Jobs
     * const job = await prisma.job.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Jobs and only return the `id`
     * const jobWithIdOnly = await prisma.job.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobCreateManyAndReturnArgs>(args?: SelectSubset<T, JobCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Job.
     * @param {JobDeleteArgs} args - Arguments to delete one Job.
     * @example
     * // Delete one Job
     * const Job = await prisma.job.delete({
     *   where: {
     *     // ... filter to delete one Job
     *   }
     * })
     * 
     */
    delete<T extends JobDeleteArgs>(args: SelectSubset<T, JobDeleteArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Job.
     * @param {JobUpdateArgs} args - Arguments to update one Job.
     * @example
     * // Update one Job
     * const job = await prisma.job.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobUpdateArgs>(args: SelectSubset<T, JobUpdateArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Jobs.
     * @param {JobDeleteManyArgs} args - Arguments to filter Jobs to delete.
     * @example
     * // Delete a few Jobs
     * const { count } = await prisma.job.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobDeleteManyArgs>(args?: SelectSubset<T, JobDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Jobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Jobs
     * const job = await prisma.job.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobUpdateManyArgs>(args: SelectSubset<T, JobUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Jobs and returns the data updated in the database.
     * @param {JobUpdateManyAndReturnArgs} args - Arguments to update many Jobs.
     * @example
     * // Update many Jobs
     * const job = await prisma.job.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Jobs and only return the `id`
     * const jobWithIdOnly = await prisma.job.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends JobUpdateManyAndReturnArgs>(args: SelectSubset<T, JobUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Job.
     * @param {JobUpsertArgs} args - Arguments to update or create a Job.
     * @example
     * // Update or create a Job
     * const job = await prisma.job.upsert({
     *   create: {
     *     // ... data to create a Job
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Job we want to update
     *   }
     * })
     */
    upsert<T extends JobUpsertArgs>(args: SelectSubset<T, JobUpsertArgs<ExtArgs>>): Prisma__JobClient<$Result.GetResult<Prisma.$JobPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Jobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobCountArgs} args - Arguments to filter Jobs to count.
     * @example
     * // Count the number of Jobs
     * const count = await prisma.job.count({
     *   where: {
     *     // ... the filter for the Jobs we want to count
     *   }
     * })
    **/
    count<T extends JobCountArgs>(
      args?: Subset<T, JobCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Job.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends JobAggregateArgs>(args: Subset<T, JobAggregateArgs>): Prisma.PrismaPromise<GetJobAggregateType<T>>

    /**
     * Group by Job.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends JobGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobGroupByArgs['orderBy'] }
        : { orderBy?: JobGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, JobGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Job model
   */
  readonly fields: JobFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Job.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    postedBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Job model
   */
  interface JobFieldRefs {
    readonly id: FieldRef<"Job", 'String'>
    readonly title: FieldRef<"Job", 'String'>
    readonly slug: FieldRef<"Job", 'String'>
    readonly company: FieldRef<"Job", 'String'>
    readonly location: FieldRef<"Job", 'String'>
    readonly type: FieldRef<"Job", 'String'>
    readonly salary: FieldRef<"Job", 'String'>
    readonly description: FieldRef<"Job", 'String'>
    readonly applyUrl: FieldRef<"Job", 'String'>
    readonly category: FieldRef<"Job", 'String'>
    readonly published: FieldRef<"Job", 'Boolean'>
    readonly createdAt: FieldRef<"Job", 'DateTime'>
    readonly updatedAt: FieldRef<"Job", 'DateTime'>
    readonly postedById: FieldRef<"Job", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Job findUnique
   */
  export type JobFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter, which Job to fetch.
     */
    where: JobWhereUniqueInput
  }

  /**
   * Job findUniqueOrThrow
   */
  export type JobFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter, which Job to fetch.
     */
    where: JobWhereUniqueInput
  }

  /**
   * Job findFirst
   */
  export type JobFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter, which Job to fetch.
     */
    where?: JobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jobs to fetch.
     */
    orderBy?: JobOrderByWithRelationInput | JobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jobs.
     */
    cursor?: JobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jobs.
     */
    distinct?: JobScalarFieldEnum | JobScalarFieldEnum[]
  }

  /**
   * Job findFirstOrThrow
   */
  export type JobFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter, which Job to fetch.
     */
    where?: JobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jobs to fetch.
     */
    orderBy?: JobOrderByWithRelationInput | JobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Jobs.
     */
    cursor?: JobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jobs.
     */
    distinct?: JobScalarFieldEnum | JobScalarFieldEnum[]
  }

  /**
   * Job findMany
   */
  export type JobFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter, which Jobs to fetch.
     */
    where?: JobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Jobs to fetch.
     */
    orderBy?: JobOrderByWithRelationInput | JobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Jobs.
     */
    cursor?: JobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Jobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Jobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Jobs.
     */
    distinct?: JobScalarFieldEnum | JobScalarFieldEnum[]
  }

  /**
   * Job create
   */
  export type JobCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * The data needed to create a Job.
     */
    data: XOR<JobCreateInput, JobUncheckedCreateInput>
  }

  /**
   * Job createMany
   */
  export type JobCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Jobs.
     */
    data: JobCreateManyInput | JobCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Job createManyAndReturn
   */
  export type JobCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * The data used to create many Jobs.
     */
    data: JobCreateManyInput | JobCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Job update
   */
  export type JobUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * The data needed to update a Job.
     */
    data: XOR<JobUpdateInput, JobUncheckedUpdateInput>
    /**
     * Choose, which Job to update.
     */
    where: JobWhereUniqueInput
  }

  /**
   * Job updateMany
   */
  export type JobUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Jobs.
     */
    data: XOR<JobUpdateManyMutationInput, JobUncheckedUpdateManyInput>
    /**
     * Filter which Jobs to update
     */
    where?: JobWhereInput
    /**
     * Limit how many Jobs to update.
     */
    limit?: number
  }

  /**
   * Job updateManyAndReturn
   */
  export type JobUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * The data used to update Jobs.
     */
    data: XOR<JobUpdateManyMutationInput, JobUncheckedUpdateManyInput>
    /**
     * Filter which Jobs to update
     */
    where?: JobWhereInput
    /**
     * Limit how many Jobs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Job upsert
   */
  export type JobUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * The filter to search for the Job to update in case it exists.
     */
    where: JobWhereUniqueInput
    /**
     * In case the Job found by the `where` argument doesn't exist, create a new Job with this data.
     */
    create: XOR<JobCreateInput, JobUncheckedCreateInput>
    /**
     * In case the Job was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobUpdateInput, JobUncheckedUpdateInput>
  }

  /**
   * Job delete
   */
  export type JobDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
    /**
     * Filter which Job to delete.
     */
    where: JobWhereUniqueInput
  }

  /**
   * Job deleteMany
   */
  export type JobDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Jobs to delete
     */
    where?: JobWhereInput
    /**
     * Limit how many Jobs to delete.
     */
    limit?: number
  }

  /**
   * Job without action
   */
  export type JobDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job
     */
    select?: JobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Job
     */
    omit?: JobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobInclude<ExtArgs> | null
  }


  /**
   * Model Developer
   */

  export type AggregateDeveloper = {
    _count: DeveloperCountAggregateOutputType | null
    _min: DeveloperMinAggregateOutputType | null
    _max: DeveloperMaxAggregateOutputType | null
  }

  export type DeveloperMinAggregateOutputType = {
    id: string | null
    tid: string | null
    fullName: string | null
    email: string | null
    role: string | null
    githubUrl: string | null
    country: string | null
    createdAt: Date | null
  }

  export type DeveloperMaxAggregateOutputType = {
    id: string | null
    tid: string | null
    fullName: string | null
    email: string | null
    role: string | null
    githubUrl: string | null
    country: string | null
    createdAt: Date | null
  }

  export type DeveloperCountAggregateOutputType = {
    id: number
    tid: number
    fullName: number
    email: number
    role: number
    skills: number
    githubUrl: number
    country: number
    createdAt: number
    _all: number
  }


  export type DeveloperMinAggregateInputType = {
    id?: true
    tid?: true
    fullName?: true
    email?: true
    role?: true
    githubUrl?: true
    country?: true
    createdAt?: true
  }

  export type DeveloperMaxAggregateInputType = {
    id?: true
    tid?: true
    fullName?: true
    email?: true
    role?: true
    githubUrl?: true
    country?: true
    createdAt?: true
  }

  export type DeveloperCountAggregateInputType = {
    id?: true
    tid?: true
    fullName?: true
    email?: true
    role?: true
    skills?: true
    githubUrl?: true
    country?: true
    createdAt?: true
    _all?: true
  }

  export type DeveloperAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Developer to aggregate.
     */
    where?: DeveloperWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Developers to fetch.
     */
    orderBy?: DeveloperOrderByWithRelationInput | DeveloperOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DeveloperWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Developers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Developers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Developers
    **/
    _count?: true | DeveloperCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DeveloperMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DeveloperMaxAggregateInputType
  }

  export type GetDeveloperAggregateType<T extends DeveloperAggregateArgs> = {
        [P in keyof T & keyof AggregateDeveloper]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDeveloper[P]>
      : GetScalarType<T[P], AggregateDeveloper[P]>
  }




  export type DeveloperGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeveloperWhereInput
    orderBy?: DeveloperOrderByWithAggregationInput | DeveloperOrderByWithAggregationInput[]
    by: DeveloperScalarFieldEnum[] | DeveloperScalarFieldEnum
    having?: DeveloperScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DeveloperCountAggregateInputType | true
    _min?: DeveloperMinAggregateInputType
    _max?: DeveloperMaxAggregateInputType
  }

  export type DeveloperGroupByOutputType = {
    id: string
    tid: string
    fullName: string
    email: string
    role: string
    skills: string[]
    githubUrl: string | null
    country: string | null
    createdAt: Date
    _count: DeveloperCountAggregateOutputType | null
    _min: DeveloperMinAggregateOutputType | null
    _max: DeveloperMaxAggregateOutputType | null
  }

  type GetDeveloperGroupByPayload<T extends DeveloperGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DeveloperGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DeveloperGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DeveloperGroupByOutputType[P]>
            : GetScalarType<T[P], DeveloperGroupByOutputType[P]>
        }
      >
    >


  export type DeveloperSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tid?: boolean
    fullName?: boolean
    email?: boolean
    role?: boolean
    skills?: boolean
    githubUrl?: boolean
    country?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["developer"]>

  export type DeveloperSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tid?: boolean
    fullName?: boolean
    email?: boolean
    role?: boolean
    skills?: boolean
    githubUrl?: boolean
    country?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["developer"]>

  export type DeveloperSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tid?: boolean
    fullName?: boolean
    email?: boolean
    role?: boolean
    skills?: boolean
    githubUrl?: boolean
    country?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["developer"]>

  export type DeveloperSelectScalar = {
    id?: boolean
    tid?: boolean
    fullName?: boolean
    email?: boolean
    role?: boolean
    skills?: boolean
    githubUrl?: boolean
    country?: boolean
    createdAt?: boolean
  }

  export type DeveloperOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tid" | "fullName" | "email" | "role" | "skills" | "githubUrl" | "country" | "createdAt", ExtArgs["result"]["developer"]>

  export type $DeveloperPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Developer"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tid: string
      fullName: string
      email: string
      role: string
      skills: string[]
      githubUrl: string | null
      country: string | null
      createdAt: Date
    }, ExtArgs["result"]["developer"]>
    composites: {}
  }

  type DeveloperGetPayload<S extends boolean | null | undefined | DeveloperDefaultArgs> = $Result.GetResult<Prisma.$DeveloperPayload, S>

  type DeveloperCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DeveloperFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DeveloperCountAggregateInputType | true
    }

  export interface DeveloperDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Developer'], meta: { name: 'Developer' } }
    /**
     * Find zero or one Developer that matches the filter.
     * @param {DeveloperFindUniqueArgs} args - Arguments to find a Developer
     * @example
     * // Get one Developer
     * const developer = await prisma.developer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DeveloperFindUniqueArgs>(args: SelectSubset<T, DeveloperFindUniqueArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Developer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DeveloperFindUniqueOrThrowArgs} args - Arguments to find a Developer
     * @example
     * // Get one Developer
     * const developer = await prisma.developer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DeveloperFindUniqueOrThrowArgs>(args: SelectSubset<T, DeveloperFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Developer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperFindFirstArgs} args - Arguments to find a Developer
     * @example
     * // Get one Developer
     * const developer = await prisma.developer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DeveloperFindFirstArgs>(args?: SelectSubset<T, DeveloperFindFirstArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Developer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperFindFirstOrThrowArgs} args - Arguments to find a Developer
     * @example
     * // Get one Developer
     * const developer = await prisma.developer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DeveloperFindFirstOrThrowArgs>(args?: SelectSubset<T, DeveloperFindFirstOrThrowArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Developers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Developers
     * const developers = await prisma.developer.findMany()
     * 
     * // Get first 10 Developers
     * const developers = await prisma.developer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const developerWithIdOnly = await prisma.developer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DeveloperFindManyArgs>(args?: SelectSubset<T, DeveloperFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Developer.
     * @param {DeveloperCreateArgs} args - Arguments to create a Developer.
     * @example
     * // Create one Developer
     * const Developer = await prisma.developer.create({
     *   data: {
     *     // ... data to create a Developer
     *   }
     * })
     * 
     */
    create<T extends DeveloperCreateArgs>(args: SelectSubset<T, DeveloperCreateArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Developers.
     * @param {DeveloperCreateManyArgs} args - Arguments to create many Developers.
     * @example
     * // Create many Developers
     * const developer = await prisma.developer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DeveloperCreateManyArgs>(args?: SelectSubset<T, DeveloperCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Developers and returns the data saved in the database.
     * @param {DeveloperCreateManyAndReturnArgs} args - Arguments to create many Developers.
     * @example
     * // Create many Developers
     * const developer = await prisma.developer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Developers and only return the `id`
     * const developerWithIdOnly = await prisma.developer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DeveloperCreateManyAndReturnArgs>(args?: SelectSubset<T, DeveloperCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Developer.
     * @param {DeveloperDeleteArgs} args - Arguments to delete one Developer.
     * @example
     * // Delete one Developer
     * const Developer = await prisma.developer.delete({
     *   where: {
     *     // ... filter to delete one Developer
     *   }
     * })
     * 
     */
    delete<T extends DeveloperDeleteArgs>(args: SelectSubset<T, DeveloperDeleteArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Developer.
     * @param {DeveloperUpdateArgs} args - Arguments to update one Developer.
     * @example
     * // Update one Developer
     * const developer = await prisma.developer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DeveloperUpdateArgs>(args: SelectSubset<T, DeveloperUpdateArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Developers.
     * @param {DeveloperDeleteManyArgs} args - Arguments to filter Developers to delete.
     * @example
     * // Delete a few Developers
     * const { count } = await prisma.developer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DeveloperDeleteManyArgs>(args?: SelectSubset<T, DeveloperDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Developers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Developers
     * const developer = await prisma.developer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DeveloperUpdateManyArgs>(args: SelectSubset<T, DeveloperUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Developers and returns the data updated in the database.
     * @param {DeveloperUpdateManyAndReturnArgs} args - Arguments to update many Developers.
     * @example
     * // Update many Developers
     * const developer = await prisma.developer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Developers and only return the `id`
     * const developerWithIdOnly = await prisma.developer.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DeveloperUpdateManyAndReturnArgs>(args: SelectSubset<T, DeveloperUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Developer.
     * @param {DeveloperUpsertArgs} args - Arguments to update or create a Developer.
     * @example
     * // Update or create a Developer
     * const developer = await prisma.developer.upsert({
     *   create: {
     *     // ... data to create a Developer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Developer we want to update
     *   }
     * })
     */
    upsert<T extends DeveloperUpsertArgs>(args: SelectSubset<T, DeveloperUpsertArgs<ExtArgs>>): Prisma__DeveloperClient<$Result.GetResult<Prisma.$DeveloperPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Developers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperCountArgs} args - Arguments to filter Developers to count.
     * @example
     * // Count the number of Developers
     * const count = await prisma.developer.count({
     *   where: {
     *     // ... the filter for the Developers we want to count
     *   }
     * })
    **/
    count<T extends DeveloperCountArgs>(
      args?: Subset<T, DeveloperCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DeveloperCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Developer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DeveloperAggregateArgs>(args: Subset<T, DeveloperAggregateArgs>): Prisma.PrismaPromise<GetDeveloperAggregateType<T>>

    /**
     * Group by Developer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeveloperGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DeveloperGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DeveloperGroupByArgs['orderBy'] }
        : { orderBy?: DeveloperGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DeveloperGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeveloperGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Developer model
   */
  readonly fields: DeveloperFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Developer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DeveloperClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Developer model
   */
  interface DeveloperFieldRefs {
    readonly id: FieldRef<"Developer", 'String'>
    readonly tid: FieldRef<"Developer", 'String'>
    readonly fullName: FieldRef<"Developer", 'String'>
    readonly email: FieldRef<"Developer", 'String'>
    readonly role: FieldRef<"Developer", 'String'>
    readonly skills: FieldRef<"Developer", 'String[]'>
    readonly githubUrl: FieldRef<"Developer", 'String'>
    readonly country: FieldRef<"Developer", 'String'>
    readonly createdAt: FieldRef<"Developer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Developer findUnique
   */
  export type DeveloperFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter, which Developer to fetch.
     */
    where: DeveloperWhereUniqueInput
  }

  /**
   * Developer findUniqueOrThrow
   */
  export type DeveloperFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter, which Developer to fetch.
     */
    where: DeveloperWhereUniqueInput
  }

  /**
   * Developer findFirst
   */
  export type DeveloperFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter, which Developer to fetch.
     */
    where?: DeveloperWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Developers to fetch.
     */
    orderBy?: DeveloperOrderByWithRelationInput | DeveloperOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Developers.
     */
    cursor?: DeveloperWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Developers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Developers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Developers.
     */
    distinct?: DeveloperScalarFieldEnum | DeveloperScalarFieldEnum[]
  }

  /**
   * Developer findFirstOrThrow
   */
  export type DeveloperFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter, which Developer to fetch.
     */
    where?: DeveloperWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Developers to fetch.
     */
    orderBy?: DeveloperOrderByWithRelationInput | DeveloperOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Developers.
     */
    cursor?: DeveloperWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Developers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Developers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Developers.
     */
    distinct?: DeveloperScalarFieldEnum | DeveloperScalarFieldEnum[]
  }

  /**
   * Developer findMany
   */
  export type DeveloperFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter, which Developers to fetch.
     */
    where?: DeveloperWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Developers to fetch.
     */
    orderBy?: DeveloperOrderByWithRelationInput | DeveloperOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Developers.
     */
    cursor?: DeveloperWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Developers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Developers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Developers.
     */
    distinct?: DeveloperScalarFieldEnum | DeveloperScalarFieldEnum[]
  }

  /**
   * Developer create
   */
  export type DeveloperCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * The data needed to create a Developer.
     */
    data: XOR<DeveloperCreateInput, DeveloperUncheckedCreateInput>
  }

  /**
   * Developer createMany
   */
  export type DeveloperCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Developers.
     */
    data: DeveloperCreateManyInput | DeveloperCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Developer createManyAndReturn
   */
  export type DeveloperCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * The data used to create many Developers.
     */
    data: DeveloperCreateManyInput | DeveloperCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Developer update
   */
  export type DeveloperUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * The data needed to update a Developer.
     */
    data: XOR<DeveloperUpdateInput, DeveloperUncheckedUpdateInput>
    /**
     * Choose, which Developer to update.
     */
    where: DeveloperWhereUniqueInput
  }

  /**
   * Developer updateMany
   */
  export type DeveloperUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Developers.
     */
    data: XOR<DeveloperUpdateManyMutationInput, DeveloperUncheckedUpdateManyInput>
    /**
     * Filter which Developers to update
     */
    where?: DeveloperWhereInput
    /**
     * Limit how many Developers to update.
     */
    limit?: number
  }

  /**
   * Developer updateManyAndReturn
   */
  export type DeveloperUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * The data used to update Developers.
     */
    data: XOR<DeveloperUpdateManyMutationInput, DeveloperUncheckedUpdateManyInput>
    /**
     * Filter which Developers to update
     */
    where?: DeveloperWhereInput
    /**
     * Limit how many Developers to update.
     */
    limit?: number
  }

  /**
   * Developer upsert
   */
  export type DeveloperUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * The filter to search for the Developer to update in case it exists.
     */
    where: DeveloperWhereUniqueInput
    /**
     * In case the Developer found by the `where` argument doesn't exist, create a new Developer with this data.
     */
    create: XOR<DeveloperCreateInput, DeveloperUncheckedCreateInput>
    /**
     * In case the Developer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DeveloperUpdateInput, DeveloperUncheckedUpdateInput>
  }

  /**
   * Developer delete
   */
  export type DeveloperDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
    /**
     * Filter which Developer to delete.
     */
    where: DeveloperWhereUniqueInput
  }

  /**
   * Developer deleteMany
   */
  export type DeveloperDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Developers to delete
     */
    where?: DeveloperWhereInput
    /**
     * Limit how many Developers to delete.
     */
    limit?: number
  }

  /**
   * Developer without action
   */
  export type DeveloperDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Developer
     */
    select?: DeveloperSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Developer
     */
    omit?: DeveloperOmit<ExtArgs> | null
  }


  /**
   * Model Service
   */

  export type AggregateService = {
    _count: ServiceCountAggregateOutputType | null
    _avg: ServiceAvgAggregateOutputType | null
    _sum: ServiceSumAggregateOutputType | null
    _min: ServiceMinAggregateOutputType | null
    _max: ServiceMaxAggregateOutputType | null
  }

  export type ServiceAvgAggregateOutputType = {
    position: number | null
  }

  export type ServiceSumAggregateOutputType = {
    position: number | null
  }

  export type ServiceMinAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    line: string | null
    audience: string | null
    about: string | null
    delivers: string | null
    proof: string | null
    art: string | null
    status: string | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    line: string | null
    audience: string | null
    about: string | null
    delivers: string | null
    proof: string | null
    art: string | null
    status: string | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCountAggregateOutputType = {
    id: number
    slug: number
    name: number
    line: number
    audience: number
    about: number
    delivers: number
    proof: number
    art: number
    status: number
    position: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ServiceAvgAggregateInputType = {
    position?: true
  }

  export type ServiceSumAggregateInputType = {
    position?: true
  }

  export type ServiceMinAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    line?: true
    audience?: true
    about?: true
    delivers?: true
    proof?: true
    art?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceMaxAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    line?: true
    audience?: true
    about?: true
    delivers?: true
    proof?: true
    art?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCountAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    line?: true
    audience?: true
    about?: true
    delivers?: true
    proof?: true
    art?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ServiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Service to aggregate.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Services
    **/
    _count?: true | ServiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ServiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ServiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServiceMaxAggregateInputType
  }

  export type GetServiceAggregateType<T extends ServiceAggregateArgs> = {
        [P in keyof T & keyof AggregateService]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateService[P]>
      : GetScalarType<T[P], AggregateService[P]>
  }




  export type ServiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceWhereInput
    orderBy?: ServiceOrderByWithAggregationInput | ServiceOrderByWithAggregationInput[]
    by: ServiceScalarFieldEnum[] | ServiceScalarFieldEnum
    having?: ServiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServiceCountAggregateInputType | true
    _avg?: ServiceAvgAggregateInputType
    _sum?: ServiceSumAggregateInputType
    _min?: ServiceMinAggregateInputType
    _max?: ServiceMaxAggregateInputType
  }

  export type ServiceGroupByOutputType = {
    id: string
    slug: string
    name: string
    line: string
    audience: string
    about: string
    delivers: string
    proof: string
    art: string
    status: string
    position: number
    createdAt: Date
    updatedAt: Date
    _count: ServiceCountAggregateOutputType | null
    _avg: ServiceAvgAggregateOutputType | null
    _sum: ServiceSumAggregateOutputType | null
    _min: ServiceMinAggregateOutputType | null
    _max: ServiceMaxAggregateOutputType | null
  }

  type GetServiceGroupByPayload<T extends ServiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServiceGroupByOutputType[P]>
            : GetScalarType<T[P], ServiceGroupByOutputType[P]>
        }
      >
    >


  export type ServiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    line?: boolean
    audience?: boolean
    about?: boolean
    delivers?: boolean
    proof?: boolean
    art?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    line?: boolean
    audience?: boolean
    about?: boolean
    delivers?: boolean
    proof?: boolean
    art?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    line?: boolean
    audience?: boolean
    about?: boolean
    delivers?: boolean
    proof?: boolean
    art?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectScalar = {
    id?: boolean
    slug?: boolean
    name?: boolean
    line?: boolean
    audience?: boolean
    about?: boolean
    delivers?: boolean
    proof?: boolean
    art?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ServiceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "name" | "line" | "audience" | "about" | "delivers" | "proof" | "art" | "status" | "position" | "createdAt" | "updatedAt", ExtArgs["result"]["service"]>

  export type $ServicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Service"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      name: string
      line: string
      audience: string
      about: string
      delivers: string
      proof: string
      art: string
      status: string
      position: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["service"]>
    composites: {}
  }

  type ServiceGetPayload<S extends boolean | null | undefined | ServiceDefaultArgs> = $Result.GetResult<Prisma.$ServicePayload, S>

  type ServiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServiceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServiceCountAggregateInputType | true
    }

  export interface ServiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Service'], meta: { name: 'Service' } }
    /**
     * Find zero or one Service that matches the filter.
     * @param {ServiceFindUniqueArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceFindUniqueArgs>(args: SelectSubset<T, ServiceFindUniqueArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Service that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceFindUniqueOrThrowArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceFindUniqueOrThrowArgs>(args: SelectSubset<T, ServiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Service that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindFirstArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceFindFirstArgs>(args?: SelectSubset<T, ServiceFindFirstArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Service that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindFirstOrThrowArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceFindFirstOrThrowArgs>(args?: SelectSubset<T, ServiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Services that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Services
     * const services = await prisma.service.findMany()
     * 
     * // Get first 10 Services
     * const services = await prisma.service.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const serviceWithIdOnly = await prisma.service.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServiceFindManyArgs>(args?: SelectSubset<T, ServiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Service.
     * @param {ServiceCreateArgs} args - Arguments to create a Service.
     * @example
     * // Create one Service
     * const Service = await prisma.service.create({
     *   data: {
     *     // ... data to create a Service
     *   }
     * })
     * 
     */
    create<T extends ServiceCreateArgs>(args: SelectSubset<T, ServiceCreateArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Services.
     * @param {ServiceCreateManyArgs} args - Arguments to create many Services.
     * @example
     * // Create many Services
     * const service = await prisma.service.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServiceCreateManyArgs>(args?: SelectSubset<T, ServiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Services and returns the data saved in the database.
     * @param {ServiceCreateManyAndReturnArgs} args - Arguments to create many Services.
     * @example
     * // Create many Services
     * const service = await prisma.service.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Services and only return the `id`
     * const serviceWithIdOnly = await prisma.service.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServiceCreateManyAndReturnArgs>(args?: SelectSubset<T, ServiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Service.
     * @param {ServiceDeleteArgs} args - Arguments to delete one Service.
     * @example
     * // Delete one Service
     * const Service = await prisma.service.delete({
     *   where: {
     *     // ... filter to delete one Service
     *   }
     * })
     * 
     */
    delete<T extends ServiceDeleteArgs>(args: SelectSubset<T, ServiceDeleteArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Service.
     * @param {ServiceUpdateArgs} args - Arguments to update one Service.
     * @example
     * // Update one Service
     * const service = await prisma.service.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServiceUpdateArgs>(args: SelectSubset<T, ServiceUpdateArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Services.
     * @param {ServiceDeleteManyArgs} args - Arguments to filter Services to delete.
     * @example
     * // Delete a few Services
     * const { count } = await prisma.service.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServiceDeleteManyArgs>(args?: SelectSubset<T, ServiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Services
     * const service = await prisma.service.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServiceUpdateManyArgs>(args: SelectSubset<T, ServiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Services and returns the data updated in the database.
     * @param {ServiceUpdateManyAndReturnArgs} args - Arguments to update many Services.
     * @example
     * // Update many Services
     * const service = await prisma.service.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Services and only return the `id`
     * const serviceWithIdOnly = await prisma.service.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ServiceUpdateManyAndReturnArgs>(args: SelectSubset<T, ServiceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Service.
     * @param {ServiceUpsertArgs} args - Arguments to update or create a Service.
     * @example
     * // Update or create a Service
     * const service = await prisma.service.upsert({
     *   create: {
     *     // ... data to create a Service
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Service we want to update
     *   }
     * })
     */
    upsert<T extends ServiceUpsertArgs>(args: SelectSubset<T, ServiceUpsertArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCountArgs} args - Arguments to filter Services to count.
     * @example
     * // Count the number of Services
     * const count = await prisma.service.count({
     *   where: {
     *     // ... the filter for the Services we want to count
     *   }
     * })
    **/
    count<T extends ServiceCountArgs>(
      args?: Subset<T, ServiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ServiceAggregateArgs>(args: Subset<T, ServiceAggregateArgs>): Prisma.PrismaPromise<GetServiceAggregateType<T>>

    /**
     * Group by Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ServiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServiceGroupByArgs['orderBy'] }
        : { orderBy?: ServiceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ServiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Service model
   */
  readonly fields: ServiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Service.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Service model
   */
  interface ServiceFieldRefs {
    readonly id: FieldRef<"Service", 'String'>
    readonly slug: FieldRef<"Service", 'String'>
    readonly name: FieldRef<"Service", 'String'>
    readonly line: FieldRef<"Service", 'String'>
    readonly audience: FieldRef<"Service", 'String'>
    readonly about: FieldRef<"Service", 'String'>
    readonly delivers: FieldRef<"Service", 'String'>
    readonly proof: FieldRef<"Service", 'String'>
    readonly art: FieldRef<"Service", 'String'>
    readonly status: FieldRef<"Service", 'String'>
    readonly position: FieldRef<"Service", 'Int'>
    readonly createdAt: FieldRef<"Service", 'DateTime'>
    readonly updatedAt: FieldRef<"Service", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Service findUnique
   */
  export type ServiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service findUniqueOrThrow
   */
  export type ServiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service findFirst
   */
  export type ServiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Services.
     */
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service findFirstOrThrow
   */
  export type ServiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Services.
     */
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service findMany
   */
  export type ServiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter, which Services to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Services.
     */
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service create
   */
  export type ServiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data needed to create a Service.
     */
    data: XOR<ServiceCreateInput, ServiceUncheckedCreateInput>
  }

  /**
   * Service createMany
   */
  export type ServiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Services.
     */
    data: ServiceCreateManyInput | ServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Service createManyAndReturn
   */
  export type ServiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data used to create many Services.
     */
    data: ServiceCreateManyInput | ServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Service update
   */
  export type ServiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data needed to update a Service.
     */
    data: XOR<ServiceUpdateInput, ServiceUncheckedUpdateInput>
    /**
     * Choose, which Service to update.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service updateMany
   */
  export type ServiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Services.
     */
    data: XOR<ServiceUpdateManyMutationInput, ServiceUncheckedUpdateManyInput>
    /**
     * Filter which Services to update
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to update.
     */
    limit?: number
  }

  /**
   * Service updateManyAndReturn
   */
  export type ServiceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data used to update Services.
     */
    data: XOR<ServiceUpdateManyMutationInput, ServiceUncheckedUpdateManyInput>
    /**
     * Filter which Services to update
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to update.
     */
    limit?: number
  }

  /**
   * Service upsert
   */
  export type ServiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The filter to search for the Service to update in case it exists.
     */
    where: ServiceWhereUniqueInput
    /**
     * In case the Service found by the `where` argument doesn't exist, create a new Service with this data.
     */
    create: XOR<ServiceCreateInput, ServiceUncheckedCreateInput>
    /**
     * In case the Service was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServiceUpdateInput, ServiceUncheckedUpdateInput>
  }

  /**
   * Service delete
   */
  export type ServiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Filter which Service to delete.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service deleteMany
   */
  export type ServiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Services to delete
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to delete.
     */
    limit?: number
  }

  /**
   * Service without action
   */
  export type ServiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    position: number | null
  }

  export type ProductSumAggregateOutputType = {
    position: number | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    title: string | null
    kind: string | null
    line: string | null
    about: string | null
    features: string | null
    facts: string | null
    url: string | null
    linkText: string | null
    icon: string | null
    shape: string | null
    featured: boolean | null
    status: string | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    title: string | null
    kind: string | null
    line: string | null
    about: string | null
    features: string | null
    facts: string | null
    url: string | null
    linkText: string | null
    icon: string | null
    shape: string | null
    featured: boolean | null
    status: string | null
    position: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    slug: number
    name: number
    title: number
    kind: number
    line: number
    about: number
    features: number
    facts: number
    url: number
    linkText: number
    icon: number
    pictures: number
    shape: number
    featured: number
    status: number
    position: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    position?: true
  }

  export type ProductSumAggregateInputType = {
    position?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    title?: true
    kind?: true
    line?: true
    about?: true
    features?: true
    facts?: true
    url?: true
    linkText?: true
    icon?: true
    shape?: true
    featured?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    title?: true
    kind?: true
    line?: true
    about?: true
    features?: true
    facts?: true
    url?: true
    linkText?: true
    icon?: true
    shape?: true
    featured?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    title?: true
    kind?: true
    line?: true
    about?: true
    features?: true
    facts?: true
    url?: true
    linkText?: true
    icon?: true
    pictures?: true
    shape?: true
    featured?: true
    status?: true
    position?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    slug: string
    name: string
    title: string
    kind: string
    line: string
    about: string
    features: string
    facts: string
    url: string
    linkText: string
    icon: string
    pictures: string[]
    shape: string
    featured: boolean
    status: string
    position: number
    createdAt: Date
    updatedAt: Date
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    title?: boolean
    kind?: boolean
    line?: boolean
    about?: boolean
    features?: boolean
    facts?: boolean
    url?: boolean
    linkText?: boolean
    icon?: boolean
    pictures?: boolean
    shape?: boolean
    featured?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    title?: boolean
    kind?: boolean
    line?: boolean
    about?: boolean
    features?: boolean
    facts?: boolean
    url?: boolean
    linkText?: boolean
    icon?: boolean
    pictures?: boolean
    shape?: boolean
    featured?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    title?: boolean
    kind?: boolean
    line?: boolean
    about?: boolean
    features?: boolean
    facts?: boolean
    url?: boolean
    linkText?: boolean
    icon?: boolean
    pictures?: boolean
    shape?: boolean
    featured?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    slug?: boolean
    name?: boolean
    title?: boolean
    kind?: boolean
    line?: boolean
    about?: boolean
    features?: boolean
    facts?: boolean
    url?: boolean
    linkText?: boolean
    icon?: boolean
    pictures?: boolean
    shape?: boolean
    featured?: boolean
    status?: boolean
    position?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "name" | "title" | "kind" | "line" | "about" | "features" | "facts" | "url" | "linkText" | "icon" | "pictures" | "shape" | "featured" | "status" | "position" | "createdAt" | "updatedAt", ExtArgs["result"]["product"]>

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      name: string
      title: string
      kind: string
      line: string
      about: string
      features: string
      facts: string
      url: string
      linkText: string
      icon: string
      pictures: string[]
      shape: string
      featured: boolean
      status: string
      position: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly slug: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly title: FieldRef<"Product", 'String'>
    readonly kind: FieldRef<"Product", 'String'>
    readonly line: FieldRef<"Product", 'String'>
    readonly about: FieldRef<"Product", 'String'>
    readonly features: FieldRef<"Product", 'String'>
    readonly facts: FieldRef<"Product", 'String'>
    readonly url: FieldRef<"Product", 'String'>
    readonly linkText: FieldRef<"Product", 'String'>
    readonly icon: FieldRef<"Product", 'String'>
    readonly pictures: FieldRef<"Product", 'String[]'>
    readonly shape: FieldRef<"Product", 'String'>
    readonly featured: FieldRef<"Product", 'Boolean'>
    readonly status: FieldRef<"Product", 'String'>
    readonly position: FieldRef<"Product", 'Int'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
  }


  /**
   * Model Enquiry
   */

  export type AggregateEnquiry = {
    _count: EnquiryCountAggregateOutputType | null
    _min: EnquiryMinAggregateOutputType | null
    _max: EnquiryMaxAggregateOutputType | null
  }

  export type EnquiryMinAggregateOutputType = {
    id: string | null
    name: string | null
    contact: string | null
    service: string | null
    message: string | null
    budget: string | null
    status: string | null
    note: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EnquiryMaxAggregateOutputType = {
    id: string | null
    name: string | null
    contact: string | null
    service: string | null
    message: string | null
    budget: string | null
    status: string | null
    note: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EnquiryCountAggregateOutputType = {
    id: number
    name: number
    contact: number
    service: number
    message: number
    budget: number
    status: number
    note: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type EnquiryMinAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    service?: true
    message?: true
    budget?: true
    status?: true
    note?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EnquiryMaxAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    service?: true
    message?: true
    budget?: true
    status?: true
    note?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EnquiryCountAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    service?: true
    message?: true
    budget?: true
    status?: true
    note?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type EnquiryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Enquiry to aggregate.
     */
    where?: EnquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Enquiries to fetch.
     */
    orderBy?: EnquiryOrderByWithRelationInput | EnquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EnquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Enquiries
    **/
    _count?: true | EnquiryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EnquiryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EnquiryMaxAggregateInputType
  }

  export type GetEnquiryAggregateType<T extends EnquiryAggregateArgs> = {
        [P in keyof T & keyof AggregateEnquiry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEnquiry[P]>
      : GetScalarType<T[P], AggregateEnquiry[P]>
  }




  export type EnquiryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EnquiryWhereInput
    orderBy?: EnquiryOrderByWithAggregationInput | EnquiryOrderByWithAggregationInput[]
    by: EnquiryScalarFieldEnum[] | EnquiryScalarFieldEnum
    having?: EnquiryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EnquiryCountAggregateInputType | true
    _min?: EnquiryMinAggregateInputType
    _max?: EnquiryMaxAggregateInputType
  }

  export type EnquiryGroupByOutputType = {
    id: string
    name: string
    contact: string
    service: string
    message: string
    budget: string
    status: string
    note: string
    createdAt: Date
    updatedAt: Date
    _count: EnquiryCountAggregateOutputType | null
    _min: EnquiryMinAggregateOutputType | null
    _max: EnquiryMaxAggregateOutputType | null
  }

  type GetEnquiryGroupByPayload<T extends EnquiryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EnquiryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EnquiryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EnquiryGroupByOutputType[P]>
            : GetScalarType<T[P], EnquiryGroupByOutputType[P]>
        }
      >
    >


  export type EnquirySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    service?: boolean
    message?: boolean
    budget?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["enquiry"]>

  export type EnquirySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    service?: boolean
    message?: boolean
    budget?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["enquiry"]>

  export type EnquirySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    service?: boolean
    message?: boolean
    budget?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["enquiry"]>

  export type EnquirySelectScalar = {
    id?: boolean
    name?: boolean
    contact?: boolean
    service?: boolean
    message?: boolean
    budget?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type EnquiryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "contact" | "service" | "message" | "budget" | "status" | "note" | "createdAt" | "updatedAt", ExtArgs["result"]["enquiry"]>

  export type $EnquiryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Enquiry"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      contact: string
      service: string
      message: string
      budget: string
      status: string
      note: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["enquiry"]>
    composites: {}
  }

  type EnquiryGetPayload<S extends boolean | null | undefined | EnquiryDefaultArgs> = $Result.GetResult<Prisma.$EnquiryPayload, S>

  type EnquiryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EnquiryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EnquiryCountAggregateInputType | true
    }

  export interface EnquiryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Enquiry'], meta: { name: 'Enquiry' } }
    /**
     * Find zero or one Enquiry that matches the filter.
     * @param {EnquiryFindUniqueArgs} args - Arguments to find a Enquiry
     * @example
     * // Get one Enquiry
     * const enquiry = await prisma.enquiry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EnquiryFindUniqueArgs>(args: SelectSubset<T, EnquiryFindUniqueArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Enquiry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EnquiryFindUniqueOrThrowArgs} args - Arguments to find a Enquiry
     * @example
     * // Get one Enquiry
     * const enquiry = await prisma.enquiry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EnquiryFindUniqueOrThrowArgs>(args: SelectSubset<T, EnquiryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Enquiry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryFindFirstArgs} args - Arguments to find a Enquiry
     * @example
     * // Get one Enquiry
     * const enquiry = await prisma.enquiry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EnquiryFindFirstArgs>(args?: SelectSubset<T, EnquiryFindFirstArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Enquiry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryFindFirstOrThrowArgs} args - Arguments to find a Enquiry
     * @example
     * // Get one Enquiry
     * const enquiry = await prisma.enquiry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EnquiryFindFirstOrThrowArgs>(args?: SelectSubset<T, EnquiryFindFirstOrThrowArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Enquiries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Enquiries
     * const enquiries = await prisma.enquiry.findMany()
     * 
     * // Get first 10 Enquiries
     * const enquiries = await prisma.enquiry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const enquiryWithIdOnly = await prisma.enquiry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EnquiryFindManyArgs>(args?: SelectSubset<T, EnquiryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Enquiry.
     * @param {EnquiryCreateArgs} args - Arguments to create a Enquiry.
     * @example
     * // Create one Enquiry
     * const Enquiry = await prisma.enquiry.create({
     *   data: {
     *     // ... data to create a Enquiry
     *   }
     * })
     * 
     */
    create<T extends EnquiryCreateArgs>(args: SelectSubset<T, EnquiryCreateArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Enquiries.
     * @param {EnquiryCreateManyArgs} args - Arguments to create many Enquiries.
     * @example
     * // Create many Enquiries
     * const enquiry = await prisma.enquiry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EnquiryCreateManyArgs>(args?: SelectSubset<T, EnquiryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Enquiries and returns the data saved in the database.
     * @param {EnquiryCreateManyAndReturnArgs} args - Arguments to create many Enquiries.
     * @example
     * // Create many Enquiries
     * const enquiry = await prisma.enquiry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Enquiries and only return the `id`
     * const enquiryWithIdOnly = await prisma.enquiry.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EnquiryCreateManyAndReturnArgs>(args?: SelectSubset<T, EnquiryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Enquiry.
     * @param {EnquiryDeleteArgs} args - Arguments to delete one Enquiry.
     * @example
     * // Delete one Enquiry
     * const Enquiry = await prisma.enquiry.delete({
     *   where: {
     *     // ... filter to delete one Enquiry
     *   }
     * })
     * 
     */
    delete<T extends EnquiryDeleteArgs>(args: SelectSubset<T, EnquiryDeleteArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Enquiry.
     * @param {EnquiryUpdateArgs} args - Arguments to update one Enquiry.
     * @example
     * // Update one Enquiry
     * const enquiry = await prisma.enquiry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EnquiryUpdateArgs>(args: SelectSubset<T, EnquiryUpdateArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Enquiries.
     * @param {EnquiryDeleteManyArgs} args - Arguments to filter Enquiries to delete.
     * @example
     * // Delete a few Enquiries
     * const { count } = await prisma.enquiry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EnquiryDeleteManyArgs>(args?: SelectSubset<T, EnquiryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Enquiries
     * const enquiry = await prisma.enquiry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EnquiryUpdateManyArgs>(args: SelectSubset<T, EnquiryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Enquiries and returns the data updated in the database.
     * @param {EnquiryUpdateManyAndReturnArgs} args - Arguments to update many Enquiries.
     * @example
     * // Update many Enquiries
     * const enquiry = await prisma.enquiry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Enquiries and only return the `id`
     * const enquiryWithIdOnly = await prisma.enquiry.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EnquiryUpdateManyAndReturnArgs>(args: SelectSubset<T, EnquiryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Enquiry.
     * @param {EnquiryUpsertArgs} args - Arguments to update or create a Enquiry.
     * @example
     * // Update or create a Enquiry
     * const enquiry = await prisma.enquiry.upsert({
     *   create: {
     *     // ... data to create a Enquiry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Enquiry we want to update
     *   }
     * })
     */
    upsert<T extends EnquiryUpsertArgs>(args: SelectSubset<T, EnquiryUpsertArgs<ExtArgs>>): Prisma__EnquiryClient<$Result.GetResult<Prisma.$EnquiryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryCountArgs} args - Arguments to filter Enquiries to count.
     * @example
     * // Count the number of Enquiries
     * const count = await prisma.enquiry.count({
     *   where: {
     *     // ... the filter for the Enquiries we want to count
     *   }
     * })
    **/
    count<T extends EnquiryCountArgs>(
      args?: Subset<T, EnquiryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EnquiryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Enquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EnquiryAggregateArgs>(args: Subset<T, EnquiryAggregateArgs>): Prisma.PrismaPromise<GetEnquiryAggregateType<T>>

    /**
     * Group by Enquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EnquiryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EnquiryGroupByArgs['orderBy'] }
        : { orderBy?: EnquiryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EnquiryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEnquiryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Enquiry model
   */
  readonly fields: EnquiryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Enquiry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EnquiryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Enquiry model
   */
  interface EnquiryFieldRefs {
    readonly id: FieldRef<"Enquiry", 'String'>
    readonly name: FieldRef<"Enquiry", 'String'>
    readonly contact: FieldRef<"Enquiry", 'String'>
    readonly service: FieldRef<"Enquiry", 'String'>
    readonly message: FieldRef<"Enquiry", 'String'>
    readonly budget: FieldRef<"Enquiry", 'String'>
    readonly status: FieldRef<"Enquiry", 'String'>
    readonly note: FieldRef<"Enquiry", 'String'>
    readonly createdAt: FieldRef<"Enquiry", 'DateTime'>
    readonly updatedAt: FieldRef<"Enquiry", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Enquiry findUnique
   */
  export type EnquiryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter, which Enquiry to fetch.
     */
    where: EnquiryWhereUniqueInput
  }

  /**
   * Enquiry findUniqueOrThrow
   */
  export type EnquiryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter, which Enquiry to fetch.
     */
    where: EnquiryWhereUniqueInput
  }

  /**
   * Enquiry findFirst
   */
  export type EnquiryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter, which Enquiry to fetch.
     */
    where?: EnquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Enquiries to fetch.
     */
    orderBy?: EnquiryOrderByWithRelationInput | EnquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Enquiries.
     */
    cursor?: EnquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Enquiries.
     */
    distinct?: EnquiryScalarFieldEnum | EnquiryScalarFieldEnum[]
  }

  /**
   * Enquiry findFirstOrThrow
   */
  export type EnquiryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter, which Enquiry to fetch.
     */
    where?: EnquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Enquiries to fetch.
     */
    orderBy?: EnquiryOrderByWithRelationInput | EnquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Enquiries.
     */
    cursor?: EnquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Enquiries.
     */
    distinct?: EnquiryScalarFieldEnum | EnquiryScalarFieldEnum[]
  }

  /**
   * Enquiry findMany
   */
  export type EnquiryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter, which Enquiries to fetch.
     */
    where?: EnquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Enquiries to fetch.
     */
    orderBy?: EnquiryOrderByWithRelationInput | EnquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Enquiries.
     */
    cursor?: EnquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Enquiries.
     */
    distinct?: EnquiryScalarFieldEnum | EnquiryScalarFieldEnum[]
  }

  /**
   * Enquiry create
   */
  export type EnquiryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * The data needed to create a Enquiry.
     */
    data: XOR<EnquiryCreateInput, EnquiryUncheckedCreateInput>
  }

  /**
   * Enquiry createMany
   */
  export type EnquiryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Enquiries.
     */
    data: EnquiryCreateManyInput | EnquiryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Enquiry createManyAndReturn
   */
  export type EnquiryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * The data used to create many Enquiries.
     */
    data: EnquiryCreateManyInput | EnquiryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Enquiry update
   */
  export type EnquiryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * The data needed to update a Enquiry.
     */
    data: XOR<EnquiryUpdateInput, EnquiryUncheckedUpdateInput>
    /**
     * Choose, which Enquiry to update.
     */
    where: EnquiryWhereUniqueInput
  }

  /**
   * Enquiry updateMany
   */
  export type EnquiryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Enquiries.
     */
    data: XOR<EnquiryUpdateManyMutationInput, EnquiryUncheckedUpdateManyInput>
    /**
     * Filter which Enquiries to update
     */
    where?: EnquiryWhereInput
    /**
     * Limit how many Enquiries to update.
     */
    limit?: number
  }

  /**
   * Enquiry updateManyAndReturn
   */
  export type EnquiryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * The data used to update Enquiries.
     */
    data: XOR<EnquiryUpdateManyMutationInput, EnquiryUncheckedUpdateManyInput>
    /**
     * Filter which Enquiries to update
     */
    where?: EnquiryWhereInput
    /**
     * Limit how many Enquiries to update.
     */
    limit?: number
  }

  /**
   * Enquiry upsert
   */
  export type EnquiryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * The filter to search for the Enquiry to update in case it exists.
     */
    where: EnquiryWhereUniqueInput
    /**
     * In case the Enquiry found by the `where` argument doesn't exist, create a new Enquiry with this data.
     */
    create: XOR<EnquiryCreateInput, EnquiryUncheckedCreateInput>
    /**
     * In case the Enquiry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EnquiryUpdateInput, EnquiryUncheckedUpdateInput>
  }

  /**
   * Enquiry delete
   */
  export type EnquiryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
    /**
     * Filter which Enquiry to delete.
     */
    where: EnquiryWhereUniqueInput
  }

  /**
   * Enquiry deleteMany
   */
  export type EnquiryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Enquiries to delete
     */
    where?: EnquiryWhereInput
    /**
     * Limit how many Enquiries to delete.
     */
    limit?: number
  }

  /**
   * Enquiry without action
   */
  export type EnquiryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Enquiry
     */
    select?: EnquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Enquiry
     */
    omit?: EnquiryOmit<ExtArgs> | null
  }


  /**
   * Model WriterSettings
   */

  export type AggregateWriterSettings = {
    _count: WriterSettingsCountAggregateOutputType | null
    _avg: WriterSettingsAvgAggregateOutputType | null
    _sum: WriterSettingsSumAggregateOutputType | null
    _min: WriterSettingsMinAggregateOutputType | null
    _max: WriterSettingsMaxAggregateOutputType | null
  }

  export type WriterSettingsAvgAggregateOutputType = {
    sessionHours: number | null
    maxWaitingDrafts: number | null
  }

  export type WriterSettingsSumAggregateOutputType = {
    sessionHours: number[]
    maxWaitingDrafts: number | null
  }

  export type WriterSettingsMinAggregateOutputType = {
    id: string | null
    enabled: boolean | null
    enabledAt: Date | null
    timeZone: string | null
    mainModel: string | null
    searchEnabled: boolean | null
    humanizerGuide: string | null
    maxWaitingDrafts: number | null
    updatedAt: Date | null
  }

  export type WriterSettingsMaxAggregateOutputType = {
    id: string | null
    enabled: boolean | null
    enabledAt: Date | null
    timeZone: string | null
    mainModel: string | null
    searchEnabled: boolean | null
    humanizerGuide: string | null
    maxWaitingDrafts: number | null
    updatedAt: Date | null
  }

  export type WriterSettingsCountAggregateOutputType = {
    id: number
    enabled: number
    enabledAt: number
    timeZone: number
    sessionHours: number
    mainModel: number
    backupModels: number
    searchEnabled: number
    humanizerGuide: number
    maxWaitingDrafts: number
    updatedAt: number
    _all: number
  }


  export type WriterSettingsAvgAggregateInputType = {
    sessionHours?: true
    maxWaitingDrafts?: true
  }

  export type WriterSettingsSumAggregateInputType = {
    sessionHours?: true
    maxWaitingDrafts?: true
  }

  export type WriterSettingsMinAggregateInputType = {
    id?: true
    enabled?: true
    enabledAt?: true
    timeZone?: true
    mainModel?: true
    searchEnabled?: true
    humanizerGuide?: true
    maxWaitingDrafts?: true
    updatedAt?: true
  }

  export type WriterSettingsMaxAggregateInputType = {
    id?: true
    enabled?: true
    enabledAt?: true
    timeZone?: true
    mainModel?: true
    searchEnabled?: true
    humanizerGuide?: true
    maxWaitingDrafts?: true
    updatedAt?: true
  }

  export type WriterSettingsCountAggregateInputType = {
    id?: true
    enabled?: true
    enabledAt?: true
    timeZone?: true
    sessionHours?: true
    mainModel?: true
    backupModels?: true
    searchEnabled?: true
    humanizerGuide?: true
    maxWaitingDrafts?: true
    updatedAt?: true
    _all?: true
  }

  export type WriterSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterSettings to aggregate.
     */
    where?: WriterSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSettings to fetch.
     */
    orderBy?: WriterSettingsOrderByWithRelationInput | WriterSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterSettings
    **/
    _count?: true | WriterSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WriterSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WriterSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterSettingsMaxAggregateInputType
  }

  export type GetWriterSettingsAggregateType<T extends WriterSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterSettings[P]>
      : GetScalarType<T[P], AggregateWriterSettings[P]>
  }




  export type WriterSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterSettingsWhereInput
    orderBy?: WriterSettingsOrderByWithAggregationInput | WriterSettingsOrderByWithAggregationInput[]
    by: WriterSettingsScalarFieldEnum[] | WriterSettingsScalarFieldEnum
    having?: WriterSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterSettingsCountAggregateInputType | true
    _avg?: WriterSettingsAvgAggregateInputType
    _sum?: WriterSettingsSumAggregateInputType
    _min?: WriterSettingsMinAggregateInputType
    _max?: WriterSettingsMaxAggregateInputType
  }

  export type WriterSettingsGroupByOutputType = {
    id: string
    enabled: boolean
    enabledAt: Date | null
    timeZone: string
    sessionHours: number[]
    mainModel: string | null
    backupModels: string[]
    searchEnabled: boolean
    humanizerGuide: string | null
    maxWaitingDrafts: number
    updatedAt: Date
    _count: WriterSettingsCountAggregateOutputType | null
    _avg: WriterSettingsAvgAggregateOutputType | null
    _sum: WriterSettingsSumAggregateOutputType | null
    _min: WriterSettingsMinAggregateOutputType | null
    _max: WriterSettingsMaxAggregateOutputType | null
  }

  type GetWriterSettingsGroupByPayload<T extends WriterSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], WriterSettingsGroupByOutputType[P]>
        }
      >
    >


  export type WriterSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enabled?: boolean
    enabledAt?: boolean
    timeZone?: boolean
    sessionHours?: boolean
    mainModel?: boolean
    backupModels?: boolean
    searchEnabled?: boolean
    humanizerGuide?: boolean
    maxWaitingDrafts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["writerSettings"]>

  export type WriterSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enabled?: boolean
    enabledAt?: boolean
    timeZone?: boolean
    sessionHours?: boolean
    mainModel?: boolean
    backupModels?: boolean
    searchEnabled?: boolean
    humanizerGuide?: boolean
    maxWaitingDrafts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["writerSettings"]>

  export type WriterSettingsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enabled?: boolean
    enabledAt?: boolean
    timeZone?: boolean
    sessionHours?: boolean
    mainModel?: boolean
    backupModels?: boolean
    searchEnabled?: boolean
    humanizerGuide?: boolean
    maxWaitingDrafts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["writerSettings"]>

  export type WriterSettingsSelectScalar = {
    id?: boolean
    enabled?: boolean
    enabledAt?: boolean
    timeZone?: boolean
    sessionHours?: boolean
    mainModel?: boolean
    backupModels?: boolean
    searchEnabled?: boolean
    humanizerGuide?: boolean
    maxWaitingDrafts?: boolean
    updatedAt?: boolean
  }

  export type WriterSettingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "enabled" | "enabledAt" | "timeZone" | "sessionHours" | "mainModel" | "backupModels" | "searchEnabled" | "humanizerGuide" | "maxWaitingDrafts" | "updatedAt", ExtArgs["result"]["writerSettings"]>

  export type $WriterSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      enabled: boolean
      enabledAt: Date | null
      timeZone: string
      sessionHours: number[]
      mainModel: string | null
      backupModels: string[]
      searchEnabled: boolean
      humanizerGuide: string | null
      maxWaitingDrafts: number
      updatedAt: Date
    }, ExtArgs["result"]["writerSettings"]>
    composites: {}
  }

  type WriterSettingsGetPayload<S extends boolean | null | undefined | WriterSettingsDefaultArgs> = $Result.GetResult<Prisma.$WriterSettingsPayload, S>

  type WriterSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterSettingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterSettingsCountAggregateInputType | true
    }

  export interface WriterSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterSettings'], meta: { name: 'WriterSettings' } }
    /**
     * Find zero or one WriterSettings that matches the filter.
     * @param {WriterSettingsFindUniqueArgs} args - Arguments to find a WriterSettings
     * @example
     * // Get one WriterSettings
     * const writerSettings = await prisma.writerSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterSettingsFindUniqueArgs>(args: SelectSubset<T, WriterSettingsFindUniqueArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterSettings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterSettingsFindUniqueOrThrowArgs} args - Arguments to find a WriterSettings
     * @example
     * // Get one WriterSettings
     * const writerSettings = await prisma.writerSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsFindFirstArgs} args - Arguments to find a WriterSettings
     * @example
     * // Get one WriterSettings
     * const writerSettings = await prisma.writerSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterSettingsFindFirstArgs>(args?: SelectSubset<T, WriterSettingsFindFirstArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsFindFirstOrThrowArgs} args - Arguments to find a WriterSettings
     * @example
     * // Get one WriterSettings
     * const writerSettings = await prisma.writerSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterSettings
     * const writerSettings = await prisma.writerSettings.findMany()
     * 
     * // Get first 10 WriterSettings
     * const writerSettings = await prisma.writerSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerSettingsWithIdOnly = await prisma.writerSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterSettingsFindManyArgs>(args?: SelectSubset<T, WriterSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterSettings.
     * @param {WriterSettingsCreateArgs} args - Arguments to create a WriterSettings.
     * @example
     * // Create one WriterSettings
     * const WriterSettings = await prisma.writerSettings.create({
     *   data: {
     *     // ... data to create a WriterSettings
     *   }
     * })
     * 
     */
    create<T extends WriterSettingsCreateArgs>(args: SelectSubset<T, WriterSettingsCreateArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterSettings.
     * @param {WriterSettingsCreateManyArgs} args - Arguments to create many WriterSettings.
     * @example
     * // Create many WriterSettings
     * const writerSettings = await prisma.writerSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterSettingsCreateManyArgs>(args?: SelectSubset<T, WriterSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterSettings and returns the data saved in the database.
     * @param {WriterSettingsCreateManyAndReturnArgs} args - Arguments to create many WriterSettings.
     * @example
     * // Create many WriterSettings
     * const writerSettings = await prisma.writerSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterSettings and only return the `id`
     * const writerSettingsWithIdOnly = await prisma.writerSettings.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterSettings.
     * @param {WriterSettingsDeleteArgs} args - Arguments to delete one WriterSettings.
     * @example
     * // Delete one WriterSettings
     * const WriterSettings = await prisma.writerSettings.delete({
     *   where: {
     *     // ... filter to delete one WriterSettings
     *   }
     * })
     * 
     */
    delete<T extends WriterSettingsDeleteArgs>(args: SelectSubset<T, WriterSettingsDeleteArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterSettings.
     * @param {WriterSettingsUpdateArgs} args - Arguments to update one WriterSettings.
     * @example
     * // Update one WriterSettings
     * const writerSettings = await prisma.writerSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterSettingsUpdateArgs>(args: SelectSubset<T, WriterSettingsUpdateArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterSettings.
     * @param {WriterSettingsDeleteManyArgs} args - Arguments to filter WriterSettings to delete.
     * @example
     * // Delete a few WriterSettings
     * const { count } = await prisma.writerSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterSettingsDeleteManyArgs>(args?: SelectSubset<T, WriterSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterSettings
     * const writerSettings = await prisma.writerSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterSettingsUpdateManyArgs>(args: SelectSubset<T, WriterSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterSettings and returns the data updated in the database.
     * @param {WriterSettingsUpdateManyAndReturnArgs} args - Arguments to update many WriterSettings.
     * @example
     * // Update many WriterSettings
     * const writerSettings = await prisma.writerSettings.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterSettings and only return the `id`
     * const writerSettingsWithIdOnly = await prisma.writerSettings.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterSettingsUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterSettingsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterSettings.
     * @param {WriterSettingsUpsertArgs} args - Arguments to update or create a WriterSettings.
     * @example
     * // Update or create a WriterSettings
     * const writerSettings = await prisma.writerSettings.upsert({
     *   create: {
     *     // ... data to create a WriterSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterSettings we want to update
     *   }
     * })
     */
    upsert<T extends WriterSettingsUpsertArgs>(args: SelectSubset<T, WriterSettingsUpsertArgs<ExtArgs>>): Prisma__WriterSettingsClient<$Result.GetResult<Prisma.$WriterSettingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsCountArgs} args - Arguments to filter WriterSettings to count.
     * @example
     * // Count the number of WriterSettings
     * const count = await prisma.writerSettings.count({
     *   where: {
     *     // ... the filter for the WriterSettings we want to count
     *   }
     * })
    **/
    count<T extends WriterSettingsCountArgs>(
      args?: Subset<T, WriterSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterSettingsAggregateArgs>(args: Subset<T, WriterSettingsAggregateArgs>): Prisma.PrismaPromise<GetWriterSettingsAggregateType<T>>

    /**
     * Group by WriterSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterSettingsGroupByArgs['orderBy'] }
        : { orderBy?: WriterSettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterSettings model
   */
  readonly fields: WriterSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterSettings model
   */
  interface WriterSettingsFieldRefs {
    readonly id: FieldRef<"WriterSettings", 'String'>
    readonly enabled: FieldRef<"WriterSettings", 'Boolean'>
    readonly enabledAt: FieldRef<"WriterSettings", 'DateTime'>
    readonly timeZone: FieldRef<"WriterSettings", 'String'>
    readonly sessionHours: FieldRef<"WriterSettings", 'Int[]'>
    readonly mainModel: FieldRef<"WriterSettings", 'String'>
    readonly backupModels: FieldRef<"WriterSettings", 'String[]'>
    readonly searchEnabled: FieldRef<"WriterSettings", 'Boolean'>
    readonly humanizerGuide: FieldRef<"WriterSettings", 'String'>
    readonly maxWaitingDrafts: FieldRef<"WriterSettings", 'Int'>
    readonly updatedAt: FieldRef<"WriterSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WriterSettings findUnique
   */
  export type WriterSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter, which WriterSettings to fetch.
     */
    where: WriterSettingsWhereUniqueInput
  }

  /**
   * WriterSettings findUniqueOrThrow
   */
  export type WriterSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter, which WriterSettings to fetch.
     */
    where: WriterSettingsWhereUniqueInput
  }

  /**
   * WriterSettings findFirst
   */
  export type WriterSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter, which WriterSettings to fetch.
     */
    where?: WriterSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSettings to fetch.
     */
    orderBy?: WriterSettingsOrderByWithRelationInput | WriterSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterSettings.
     */
    cursor?: WriterSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSettings.
     */
    distinct?: WriterSettingsScalarFieldEnum | WriterSettingsScalarFieldEnum[]
  }

  /**
   * WriterSettings findFirstOrThrow
   */
  export type WriterSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter, which WriterSettings to fetch.
     */
    where?: WriterSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSettings to fetch.
     */
    orderBy?: WriterSettingsOrderByWithRelationInput | WriterSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterSettings.
     */
    cursor?: WriterSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSettings.
     */
    distinct?: WriterSettingsScalarFieldEnum | WriterSettingsScalarFieldEnum[]
  }

  /**
   * WriterSettings findMany
   */
  export type WriterSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter, which WriterSettings to fetch.
     */
    where?: WriterSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSettings to fetch.
     */
    orderBy?: WriterSettingsOrderByWithRelationInput | WriterSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterSettings.
     */
    cursor?: WriterSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSettings.
     */
    distinct?: WriterSettingsScalarFieldEnum | WriterSettingsScalarFieldEnum[]
  }

  /**
   * WriterSettings create
   */
  export type WriterSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * The data needed to create a WriterSettings.
     */
    data: XOR<WriterSettingsCreateInput, WriterSettingsUncheckedCreateInput>
  }

  /**
   * WriterSettings createMany
   */
  export type WriterSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterSettings.
     */
    data: WriterSettingsCreateManyInput | WriterSettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterSettings createManyAndReturn
   */
  export type WriterSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * The data used to create many WriterSettings.
     */
    data: WriterSettingsCreateManyInput | WriterSettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterSettings update
   */
  export type WriterSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * The data needed to update a WriterSettings.
     */
    data: XOR<WriterSettingsUpdateInput, WriterSettingsUncheckedUpdateInput>
    /**
     * Choose, which WriterSettings to update.
     */
    where: WriterSettingsWhereUniqueInput
  }

  /**
   * WriterSettings updateMany
   */
  export type WriterSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterSettings.
     */
    data: XOR<WriterSettingsUpdateManyMutationInput, WriterSettingsUncheckedUpdateManyInput>
    /**
     * Filter which WriterSettings to update
     */
    where?: WriterSettingsWhereInput
    /**
     * Limit how many WriterSettings to update.
     */
    limit?: number
  }

  /**
   * WriterSettings updateManyAndReturn
   */
  export type WriterSettingsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * The data used to update WriterSettings.
     */
    data: XOR<WriterSettingsUpdateManyMutationInput, WriterSettingsUncheckedUpdateManyInput>
    /**
     * Filter which WriterSettings to update
     */
    where?: WriterSettingsWhereInput
    /**
     * Limit how many WriterSettings to update.
     */
    limit?: number
  }

  /**
   * WriterSettings upsert
   */
  export type WriterSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * The filter to search for the WriterSettings to update in case it exists.
     */
    where: WriterSettingsWhereUniqueInput
    /**
     * In case the WriterSettings found by the `where` argument doesn't exist, create a new WriterSettings with this data.
     */
    create: XOR<WriterSettingsCreateInput, WriterSettingsUncheckedCreateInput>
    /**
     * In case the WriterSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterSettingsUpdateInput, WriterSettingsUncheckedUpdateInput>
  }

  /**
   * WriterSettings delete
   */
  export type WriterSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
    /**
     * Filter which WriterSettings to delete.
     */
    where: WriterSettingsWhereUniqueInput
  }

  /**
   * WriterSettings deleteMany
   */
  export type WriterSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterSettings to delete
     */
    where?: WriterSettingsWhereInput
    /**
     * Limit how many WriterSettings to delete.
     */
    limit?: number
  }

  /**
   * WriterSettings without action
   */
  export type WriterSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSettings
     */
    select?: WriterSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSettings
     */
    omit?: WriterSettingsOmit<ExtArgs> | null
  }


  /**
   * Model WriterKey
   */

  export type AggregateWriterKey = {
    _count: WriterKeyCountAggregateOutputType | null
    _avg: WriterKeyAvgAggregateOutputType | null
    _sum: WriterKeySumAggregateOutputType | null
    _min: WriterKeyMinAggregateOutputType | null
    _max: WriterKeyMaxAggregateOutputType | null
  }

  export type WriterKeyAvgAggregateOutputType = {
    position: number | null
  }

  export type WriterKeySumAggregateOutputType = {
    position: number | null
  }

  export type WriterKeyMinAggregateOutputType = {
    id: string | null
    label: string | null
    encrypted: string | null
    last4: string | null
    position: number | null
    status: string | null
    statusAt: Date | null
    createdAt: Date | null
  }

  export type WriterKeyMaxAggregateOutputType = {
    id: string | null
    label: string | null
    encrypted: string | null
    last4: string | null
    position: number | null
    status: string | null
    statusAt: Date | null
    createdAt: Date | null
  }

  export type WriterKeyCountAggregateOutputType = {
    id: number
    label: number
    encrypted: number
    last4: number
    position: number
    status: number
    statusAt: number
    createdAt: number
    _all: number
  }


  export type WriterKeyAvgAggregateInputType = {
    position?: true
  }

  export type WriterKeySumAggregateInputType = {
    position?: true
  }

  export type WriterKeyMinAggregateInputType = {
    id?: true
    label?: true
    encrypted?: true
    last4?: true
    position?: true
    status?: true
    statusAt?: true
    createdAt?: true
  }

  export type WriterKeyMaxAggregateInputType = {
    id?: true
    label?: true
    encrypted?: true
    last4?: true
    position?: true
    status?: true
    statusAt?: true
    createdAt?: true
  }

  export type WriterKeyCountAggregateInputType = {
    id?: true
    label?: true
    encrypted?: true
    last4?: true
    position?: true
    status?: true
    statusAt?: true
    createdAt?: true
    _all?: true
  }

  export type WriterKeyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterKey to aggregate.
     */
    where?: WriterKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterKeys to fetch.
     */
    orderBy?: WriterKeyOrderByWithRelationInput | WriterKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterKeys
    **/
    _count?: true | WriterKeyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WriterKeyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WriterKeySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterKeyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterKeyMaxAggregateInputType
  }

  export type GetWriterKeyAggregateType<T extends WriterKeyAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterKey]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterKey[P]>
      : GetScalarType<T[P], AggregateWriterKey[P]>
  }




  export type WriterKeyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterKeyWhereInput
    orderBy?: WriterKeyOrderByWithAggregationInput | WriterKeyOrderByWithAggregationInput[]
    by: WriterKeyScalarFieldEnum[] | WriterKeyScalarFieldEnum
    having?: WriterKeyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterKeyCountAggregateInputType | true
    _avg?: WriterKeyAvgAggregateInputType
    _sum?: WriterKeySumAggregateInputType
    _min?: WriterKeyMinAggregateInputType
    _max?: WriterKeyMaxAggregateInputType
  }

  export type WriterKeyGroupByOutputType = {
    id: string
    label: string
    encrypted: string
    last4: string
    position: number
    status: string
    statusAt: Date | null
    createdAt: Date
    _count: WriterKeyCountAggregateOutputType | null
    _avg: WriterKeyAvgAggregateOutputType | null
    _sum: WriterKeySumAggregateOutputType | null
    _min: WriterKeyMinAggregateOutputType | null
    _max: WriterKeyMaxAggregateOutputType | null
  }

  type GetWriterKeyGroupByPayload<T extends WriterKeyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterKeyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterKeyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterKeyGroupByOutputType[P]>
            : GetScalarType<T[P], WriterKeyGroupByOutputType[P]>
        }
      >
    >


  export type WriterKeySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    encrypted?: boolean
    last4?: boolean
    position?: boolean
    status?: boolean
    statusAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["writerKey"]>

  export type WriterKeySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    encrypted?: boolean
    last4?: boolean
    position?: boolean
    status?: boolean
    statusAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["writerKey"]>

  export type WriterKeySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    label?: boolean
    encrypted?: boolean
    last4?: boolean
    position?: boolean
    status?: boolean
    statusAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["writerKey"]>

  export type WriterKeySelectScalar = {
    id?: boolean
    label?: boolean
    encrypted?: boolean
    last4?: boolean
    position?: boolean
    status?: boolean
    statusAt?: boolean
    createdAt?: boolean
  }

  export type WriterKeyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "label" | "encrypted" | "last4" | "position" | "status" | "statusAt" | "createdAt", ExtArgs["result"]["writerKey"]>

  export type $WriterKeyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterKey"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      label: string
      encrypted: string
      last4: string
      position: number
      status: string
      statusAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["writerKey"]>
    composites: {}
  }

  type WriterKeyGetPayload<S extends boolean | null | undefined | WriterKeyDefaultArgs> = $Result.GetResult<Prisma.$WriterKeyPayload, S>

  type WriterKeyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterKeyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterKeyCountAggregateInputType | true
    }

  export interface WriterKeyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterKey'], meta: { name: 'WriterKey' } }
    /**
     * Find zero or one WriterKey that matches the filter.
     * @param {WriterKeyFindUniqueArgs} args - Arguments to find a WriterKey
     * @example
     * // Get one WriterKey
     * const writerKey = await prisma.writerKey.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterKeyFindUniqueArgs>(args: SelectSubset<T, WriterKeyFindUniqueArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterKey that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterKeyFindUniqueOrThrowArgs} args - Arguments to find a WriterKey
     * @example
     * // Get one WriterKey
     * const writerKey = await prisma.writerKey.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterKeyFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterKeyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterKey that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyFindFirstArgs} args - Arguments to find a WriterKey
     * @example
     * // Get one WriterKey
     * const writerKey = await prisma.writerKey.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterKeyFindFirstArgs>(args?: SelectSubset<T, WriterKeyFindFirstArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterKey that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyFindFirstOrThrowArgs} args - Arguments to find a WriterKey
     * @example
     * // Get one WriterKey
     * const writerKey = await prisma.writerKey.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterKeyFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterKeyFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterKeys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterKeys
     * const writerKeys = await prisma.writerKey.findMany()
     * 
     * // Get first 10 WriterKeys
     * const writerKeys = await prisma.writerKey.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerKeyWithIdOnly = await prisma.writerKey.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterKeyFindManyArgs>(args?: SelectSubset<T, WriterKeyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterKey.
     * @param {WriterKeyCreateArgs} args - Arguments to create a WriterKey.
     * @example
     * // Create one WriterKey
     * const WriterKey = await prisma.writerKey.create({
     *   data: {
     *     // ... data to create a WriterKey
     *   }
     * })
     * 
     */
    create<T extends WriterKeyCreateArgs>(args: SelectSubset<T, WriterKeyCreateArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterKeys.
     * @param {WriterKeyCreateManyArgs} args - Arguments to create many WriterKeys.
     * @example
     * // Create many WriterKeys
     * const writerKey = await prisma.writerKey.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterKeyCreateManyArgs>(args?: SelectSubset<T, WriterKeyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterKeys and returns the data saved in the database.
     * @param {WriterKeyCreateManyAndReturnArgs} args - Arguments to create many WriterKeys.
     * @example
     * // Create many WriterKeys
     * const writerKey = await prisma.writerKey.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterKeys and only return the `id`
     * const writerKeyWithIdOnly = await prisma.writerKey.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterKeyCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterKeyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterKey.
     * @param {WriterKeyDeleteArgs} args - Arguments to delete one WriterKey.
     * @example
     * // Delete one WriterKey
     * const WriterKey = await prisma.writerKey.delete({
     *   where: {
     *     // ... filter to delete one WriterKey
     *   }
     * })
     * 
     */
    delete<T extends WriterKeyDeleteArgs>(args: SelectSubset<T, WriterKeyDeleteArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterKey.
     * @param {WriterKeyUpdateArgs} args - Arguments to update one WriterKey.
     * @example
     * // Update one WriterKey
     * const writerKey = await prisma.writerKey.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterKeyUpdateArgs>(args: SelectSubset<T, WriterKeyUpdateArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterKeys.
     * @param {WriterKeyDeleteManyArgs} args - Arguments to filter WriterKeys to delete.
     * @example
     * // Delete a few WriterKeys
     * const { count } = await prisma.writerKey.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterKeyDeleteManyArgs>(args?: SelectSubset<T, WriterKeyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterKeys
     * const writerKey = await prisma.writerKey.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterKeyUpdateManyArgs>(args: SelectSubset<T, WriterKeyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterKeys and returns the data updated in the database.
     * @param {WriterKeyUpdateManyAndReturnArgs} args - Arguments to update many WriterKeys.
     * @example
     * // Update many WriterKeys
     * const writerKey = await prisma.writerKey.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterKeys and only return the `id`
     * const writerKeyWithIdOnly = await prisma.writerKey.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterKeyUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterKeyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterKey.
     * @param {WriterKeyUpsertArgs} args - Arguments to update or create a WriterKey.
     * @example
     * // Update or create a WriterKey
     * const writerKey = await prisma.writerKey.upsert({
     *   create: {
     *     // ... data to create a WriterKey
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterKey we want to update
     *   }
     * })
     */
    upsert<T extends WriterKeyUpsertArgs>(args: SelectSubset<T, WriterKeyUpsertArgs<ExtArgs>>): Prisma__WriterKeyClient<$Result.GetResult<Prisma.$WriterKeyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterKeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyCountArgs} args - Arguments to filter WriterKeys to count.
     * @example
     * // Count the number of WriterKeys
     * const count = await prisma.writerKey.count({
     *   where: {
     *     // ... the filter for the WriterKeys we want to count
     *   }
     * })
    **/
    count<T extends WriterKeyCountArgs>(
      args?: Subset<T, WriterKeyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterKeyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterKeyAggregateArgs>(args: Subset<T, WriterKeyAggregateArgs>): Prisma.PrismaPromise<GetWriterKeyAggregateType<T>>

    /**
     * Group by WriterKey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterKeyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterKeyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterKeyGroupByArgs['orderBy'] }
        : { orderBy?: WriterKeyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterKeyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterKeyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterKey model
   */
  readonly fields: WriterKeyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterKey.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterKeyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterKey model
   */
  interface WriterKeyFieldRefs {
    readonly id: FieldRef<"WriterKey", 'String'>
    readonly label: FieldRef<"WriterKey", 'String'>
    readonly encrypted: FieldRef<"WriterKey", 'String'>
    readonly last4: FieldRef<"WriterKey", 'String'>
    readonly position: FieldRef<"WriterKey", 'Int'>
    readonly status: FieldRef<"WriterKey", 'String'>
    readonly statusAt: FieldRef<"WriterKey", 'DateTime'>
    readonly createdAt: FieldRef<"WriterKey", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WriterKey findUnique
   */
  export type WriterKeyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter, which WriterKey to fetch.
     */
    where: WriterKeyWhereUniqueInput
  }

  /**
   * WriterKey findUniqueOrThrow
   */
  export type WriterKeyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter, which WriterKey to fetch.
     */
    where: WriterKeyWhereUniqueInput
  }

  /**
   * WriterKey findFirst
   */
  export type WriterKeyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter, which WriterKey to fetch.
     */
    where?: WriterKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterKeys to fetch.
     */
    orderBy?: WriterKeyOrderByWithRelationInput | WriterKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterKeys.
     */
    cursor?: WriterKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterKeys.
     */
    distinct?: WriterKeyScalarFieldEnum | WriterKeyScalarFieldEnum[]
  }

  /**
   * WriterKey findFirstOrThrow
   */
  export type WriterKeyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter, which WriterKey to fetch.
     */
    where?: WriterKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterKeys to fetch.
     */
    orderBy?: WriterKeyOrderByWithRelationInput | WriterKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterKeys.
     */
    cursor?: WriterKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterKeys.
     */
    distinct?: WriterKeyScalarFieldEnum | WriterKeyScalarFieldEnum[]
  }

  /**
   * WriterKey findMany
   */
  export type WriterKeyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter, which WriterKeys to fetch.
     */
    where?: WriterKeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterKeys to fetch.
     */
    orderBy?: WriterKeyOrderByWithRelationInput | WriterKeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterKeys.
     */
    cursor?: WriterKeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterKeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterKeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterKeys.
     */
    distinct?: WriterKeyScalarFieldEnum | WriterKeyScalarFieldEnum[]
  }

  /**
   * WriterKey create
   */
  export type WriterKeyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * The data needed to create a WriterKey.
     */
    data: XOR<WriterKeyCreateInput, WriterKeyUncheckedCreateInput>
  }

  /**
   * WriterKey createMany
   */
  export type WriterKeyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterKeys.
     */
    data: WriterKeyCreateManyInput | WriterKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterKey createManyAndReturn
   */
  export type WriterKeyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * The data used to create many WriterKeys.
     */
    data: WriterKeyCreateManyInput | WriterKeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterKey update
   */
  export type WriterKeyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * The data needed to update a WriterKey.
     */
    data: XOR<WriterKeyUpdateInput, WriterKeyUncheckedUpdateInput>
    /**
     * Choose, which WriterKey to update.
     */
    where: WriterKeyWhereUniqueInput
  }

  /**
   * WriterKey updateMany
   */
  export type WriterKeyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterKeys.
     */
    data: XOR<WriterKeyUpdateManyMutationInput, WriterKeyUncheckedUpdateManyInput>
    /**
     * Filter which WriterKeys to update
     */
    where?: WriterKeyWhereInput
    /**
     * Limit how many WriterKeys to update.
     */
    limit?: number
  }

  /**
   * WriterKey updateManyAndReturn
   */
  export type WriterKeyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * The data used to update WriterKeys.
     */
    data: XOR<WriterKeyUpdateManyMutationInput, WriterKeyUncheckedUpdateManyInput>
    /**
     * Filter which WriterKeys to update
     */
    where?: WriterKeyWhereInput
    /**
     * Limit how many WriterKeys to update.
     */
    limit?: number
  }

  /**
   * WriterKey upsert
   */
  export type WriterKeyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * The filter to search for the WriterKey to update in case it exists.
     */
    where: WriterKeyWhereUniqueInput
    /**
     * In case the WriterKey found by the `where` argument doesn't exist, create a new WriterKey with this data.
     */
    create: XOR<WriterKeyCreateInput, WriterKeyUncheckedCreateInput>
    /**
     * In case the WriterKey was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterKeyUpdateInput, WriterKeyUncheckedUpdateInput>
  }

  /**
   * WriterKey delete
   */
  export type WriterKeyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
    /**
     * Filter which WriterKey to delete.
     */
    where: WriterKeyWhereUniqueInput
  }

  /**
   * WriterKey deleteMany
   */
  export type WriterKeyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterKeys to delete
     */
    where?: WriterKeyWhereInput
    /**
     * Limit how many WriterKeys to delete.
     */
    limit?: number
  }

  /**
   * WriterKey without action
   */
  export type WriterKeyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterKey
     */
    select?: WriterKeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterKey
     */
    omit?: WriterKeyOmit<ExtArgs> | null
  }


  /**
   * Model WriterTopic
   */

  export type AggregateWriterTopic = {
    _count: WriterTopicCountAggregateOutputType | null
    _avg: WriterTopicAvgAggregateOutputType | null
    _sum: WriterTopicSumAggregateOutputType | null
    _min: WriterTopicMinAggregateOutputType | null
    _max: WriterTopicMaxAggregateOutputType | null
  }

  export type WriterTopicAvgAggregateOutputType = {
    position: number | null
  }

  export type WriterTopicSumAggregateOutputType = {
    position: number | null
  }

  export type WriterTopicMinAggregateOutputType = {
    id: string | null
    name: string | null
    postCategory: string | null
    enabled: boolean | null
    position: number | null
  }

  export type WriterTopicMaxAggregateOutputType = {
    id: string | null
    name: string | null
    postCategory: string | null
    enabled: boolean | null
    position: number | null
  }

  export type WriterTopicCountAggregateOutputType = {
    id: number
    name: number
    postCategory: number
    enabled: number
    searchSites: number
    position: number
    _all: number
  }


  export type WriterTopicAvgAggregateInputType = {
    position?: true
  }

  export type WriterTopicSumAggregateInputType = {
    position?: true
  }

  export type WriterTopicMinAggregateInputType = {
    id?: true
    name?: true
    postCategory?: true
    enabled?: true
    position?: true
  }

  export type WriterTopicMaxAggregateInputType = {
    id?: true
    name?: true
    postCategory?: true
    enabled?: true
    position?: true
  }

  export type WriterTopicCountAggregateInputType = {
    id?: true
    name?: true
    postCategory?: true
    enabled?: true
    searchSites?: true
    position?: true
    _all?: true
  }

  export type WriterTopicAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterTopic to aggregate.
     */
    where?: WriterTopicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterTopics to fetch.
     */
    orderBy?: WriterTopicOrderByWithRelationInput | WriterTopicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterTopicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterTopics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterTopics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterTopics
    **/
    _count?: true | WriterTopicCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WriterTopicAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WriterTopicSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterTopicMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterTopicMaxAggregateInputType
  }

  export type GetWriterTopicAggregateType<T extends WriterTopicAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterTopic]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterTopic[P]>
      : GetScalarType<T[P], AggregateWriterTopic[P]>
  }




  export type WriterTopicGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterTopicWhereInput
    orderBy?: WriterTopicOrderByWithAggregationInput | WriterTopicOrderByWithAggregationInput[]
    by: WriterTopicScalarFieldEnum[] | WriterTopicScalarFieldEnum
    having?: WriterTopicScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterTopicCountAggregateInputType | true
    _avg?: WriterTopicAvgAggregateInputType
    _sum?: WriterTopicSumAggregateInputType
    _min?: WriterTopicMinAggregateInputType
    _max?: WriterTopicMaxAggregateInputType
  }

  export type WriterTopicGroupByOutputType = {
    id: string
    name: string
    postCategory: string
    enabled: boolean
    searchSites: string[]
    position: number
    _count: WriterTopicCountAggregateOutputType | null
    _avg: WriterTopicAvgAggregateOutputType | null
    _sum: WriterTopicSumAggregateOutputType | null
    _min: WriterTopicMinAggregateOutputType | null
    _max: WriterTopicMaxAggregateOutputType | null
  }

  type GetWriterTopicGroupByPayload<T extends WriterTopicGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterTopicGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterTopicGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterTopicGroupByOutputType[P]>
            : GetScalarType<T[P], WriterTopicGroupByOutputType[P]>
        }
      >
    >


  export type WriterTopicSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    postCategory?: boolean
    enabled?: boolean
    searchSites?: boolean
    position?: boolean
    sources?: boolean | WriterTopic$sourcesArgs<ExtArgs>
    _count?: boolean | WriterTopicCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerTopic"]>

  export type WriterTopicSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    postCategory?: boolean
    enabled?: boolean
    searchSites?: boolean
    position?: boolean
  }, ExtArgs["result"]["writerTopic"]>

  export type WriterTopicSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    postCategory?: boolean
    enabled?: boolean
    searchSites?: boolean
    position?: boolean
  }, ExtArgs["result"]["writerTopic"]>

  export type WriterTopicSelectScalar = {
    id?: boolean
    name?: boolean
    postCategory?: boolean
    enabled?: boolean
    searchSites?: boolean
    position?: boolean
  }

  export type WriterTopicOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "postCategory" | "enabled" | "searchSites" | "position", ExtArgs["result"]["writerTopic"]>
  export type WriterTopicInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sources?: boolean | WriterTopic$sourcesArgs<ExtArgs>
    _count?: boolean | WriterTopicCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WriterTopicIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type WriterTopicIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $WriterTopicPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterTopic"
    objects: {
      sources: Prisma.$WriterSourcePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      postCategory: string
      enabled: boolean
      searchSites: string[]
      position: number
    }, ExtArgs["result"]["writerTopic"]>
    composites: {}
  }

  type WriterTopicGetPayload<S extends boolean | null | undefined | WriterTopicDefaultArgs> = $Result.GetResult<Prisma.$WriterTopicPayload, S>

  type WriterTopicCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterTopicFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterTopicCountAggregateInputType | true
    }

  export interface WriterTopicDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterTopic'], meta: { name: 'WriterTopic' } }
    /**
     * Find zero or one WriterTopic that matches the filter.
     * @param {WriterTopicFindUniqueArgs} args - Arguments to find a WriterTopic
     * @example
     * // Get one WriterTopic
     * const writerTopic = await prisma.writerTopic.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterTopicFindUniqueArgs>(args: SelectSubset<T, WriterTopicFindUniqueArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterTopic that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterTopicFindUniqueOrThrowArgs} args - Arguments to find a WriterTopic
     * @example
     * // Get one WriterTopic
     * const writerTopic = await prisma.writerTopic.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterTopicFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterTopicFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterTopic that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicFindFirstArgs} args - Arguments to find a WriterTopic
     * @example
     * // Get one WriterTopic
     * const writerTopic = await prisma.writerTopic.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterTopicFindFirstArgs>(args?: SelectSubset<T, WriterTopicFindFirstArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterTopic that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicFindFirstOrThrowArgs} args - Arguments to find a WriterTopic
     * @example
     * // Get one WriterTopic
     * const writerTopic = await prisma.writerTopic.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterTopicFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterTopicFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterTopics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterTopics
     * const writerTopics = await prisma.writerTopic.findMany()
     * 
     * // Get first 10 WriterTopics
     * const writerTopics = await prisma.writerTopic.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerTopicWithIdOnly = await prisma.writerTopic.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterTopicFindManyArgs>(args?: SelectSubset<T, WriterTopicFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterTopic.
     * @param {WriterTopicCreateArgs} args - Arguments to create a WriterTopic.
     * @example
     * // Create one WriterTopic
     * const WriterTopic = await prisma.writerTopic.create({
     *   data: {
     *     // ... data to create a WriterTopic
     *   }
     * })
     * 
     */
    create<T extends WriterTopicCreateArgs>(args: SelectSubset<T, WriterTopicCreateArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterTopics.
     * @param {WriterTopicCreateManyArgs} args - Arguments to create many WriterTopics.
     * @example
     * // Create many WriterTopics
     * const writerTopic = await prisma.writerTopic.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterTopicCreateManyArgs>(args?: SelectSubset<T, WriterTopicCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterTopics and returns the data saved in the database.
     * @param {WriterTopicCreateManyAndReturnArgs} args - Arguments to create many WriterTopics.
     * @example
     * // Create many WriterTopics
     * const writerTopic = await prisma.writerTopic.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterTopics and only return the `id`
     * const writerTopicWithIdOnly = await prisma.writerTopic.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterTopicCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterTopicCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterTopic.
     * @param {WriterTopicDeleteArgs} args - Arguments to delete one WriterTopic.
     * @example
     * // Delete one WriterTopic
     * const WriterTopic = await prisma.writerTopic.delete({
     *   where: {
     *     // ... filter to delete one WriterTopic
     *   }
     * })
     * 
     */
    delete<T extends WriterTopicDeleteArgs>(args: SelectSubset<T, WriterTopicDeleteArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterTopic.
     * @param {WriterTopicUpdateArgs} args - Arguments to update one WriterTopic.
     * @example
     * // Update one WriterTopic
     * const writerTopic = await prisma.writerTopic.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterTopicUpdateArgs>(args: SelectSubset<T, WriterTopicUpdateArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterTopics.
     * @param {WriterTopicDeleteManyArgs} args - Arguments to filter WriterTopics to delete.
     * @example
     * // Delete a few WriterTopics
     * const { count } = await prisma.writerTopic.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterTopicDeleteManyArgs>(args?: SelectSubset<T, WriterTopicDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterTopics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterTopics
     * const writerTopic = await prisma.writerTopic.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterTopicUpdateManyArgs>(args: SelectSubset<T, WriterTopicUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterTopics and returns the data updated in the database.
     * @param {WriterTopicUpdateManyAndReturnArgs} args - Arguments to update many WriterTopics.
     * @example
     * // Update many WriterTopics
     * const writerTopic = await prisma.writerTopic.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterTopics and only return the `id`
     * const writerTopicWithIdOnly = await prisma.writerTopic.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterTopicUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterTopicUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterTopic.
     * @param {WriterTopicUpsertArgs} args - Arguments to update or create a WriterTopic.
     * @example
     * // Update or create a WriterTopic
     * const writerTopic = await prisma.writerTopic.upsert({
     *   create: {
     *     // ... data to create a WriterTopic
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterTopic we want to update
     *   }
     * })
     */
    upsert<T extends WriterTopicUpsertArgs>(args: SelectSubset<T, WriterTopicUpsertArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterTopics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicCountArgs} args - Arguments to filter WriterTopics to count.
     * @example
     * // Count the number of WriterTopics
     * const count = await prisma.writerTopic.count({
     *   where: {
     *     // ... the filter for the WriterTopics we want to count
     *   }
     * })
    **/
    count<T extends WriterTopicCountArgs>(
      args?: Subset<T, WriterTopicCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterTopicCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterTopic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterTopicAggregateArgs>(args: Subset<T, WriterTopicAggregateArgs>): Prisma.PrismaPromise<GetWriterTopicAggregateType<T>>

    /**
     * Group by WriterTopic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterTopicGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterTopicGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterTopicGroupByArgs['orderBy'] }
        : { orderBy?: WriterTopicGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterTopicGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterTopicGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterTopic model
   */
  readonly fields: WriterTopicFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterTopic.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterTopicClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sources<T extends WriterTopic$sourcesArgs<ExtArgs> = {}>(args?: Subset<T, WriterTopic$sourcesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterTopic model
   */
  interface WriterTopicFieldRefs {
    readonly id: FieldRef<"WriterTopic", 'String'>
    readonly name: FieldRef<"WriterTopic", 'String'>
    readonly postCategory: FieldRef<"WriterTopic", 'String'>
    readonly enabled: FieldRef<"WriterTopic", 'Boolean'>
    readonly searchSites: FieldRef<"WriterTopic", 'String[]'>
    readonly position: FieldRef<"WriterTopic", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * WriterTopic findUnique
   */
  export type WriterTopicFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter, which WriterTopic to fetch.
     */
    where: WriterTopicWhereUniqueInput
  }

  /**
   * WriterTopic findUniqueOrThrow
   */
  export type WriterTopicFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter, which WriterTopic to fetch.
     */
    where: WriterTopicWhereUniqueInput
  }

  /**
   * WriterTopic findFirst
   */
  export type WriterTopicFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter, which WriterTopic to fetch.
     */
    where?: WriterTopicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterTopics to fetch.
     */
    orderBy?: WriterTopicOrderByWithRelationInput | WriterTopicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterTopics.
     */
    cursor?: WriterTopicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterTopics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterTopics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterTopics.
     */
    distinct?: WriterTopicScalarFieldEnum | WriterTopicScalarFieldEnum[]
  }

  /**
   * WriterTopic findFirstOrThrow
   */
  export type WriterTopicFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter, which WriterTopic to fetch.
     */
    where?: WriterTopicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterTopics to fetch.
     */
    orderBy?: WriterTopicOrderByWithRelationInput | WriterTopicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterTopics.
     */
    cursor?: WriterTopicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterTopics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterTopics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterTopics.
     */
    distinct?: WriterTopicScalarFieldEnum | WriterTopicScalarFieldEnum[]
  }

  /**
   * WriterTopic findMany
   */
  export type WriterTopicFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter, which WriterTopics to fetch.
     */
    where?: WriterTopicWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterTopics to fetch.
     */
    orderBy?: WriterTopicOrderByWithRelationInput | WriterTopicOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterTopics.
     */
    cursor?: WriterTopicWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterTopics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterTopics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterTopics.
     */
    distinct?: WriterTopicScalarFieldEnum | WriterTopicScalarFieldEnum[]
  }

  /**
   * WriterTopic create
   */
  export type WriterTopicCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * The data needed to create a WriterTopic.
     */
    data: XOR<WriterTopicCreateInput, WriterTopicUncheckedCreateInput>
  }

  /**
   * WriterTopic createMany
   */
  export type WriterTopicCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterTopics.
     */
    data: WriterTopicCreateManyInput | WriterTopicCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterTopic createManyAndReturn
   */
  export type WriterTopicCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * The data used to create many WriterTopics.
     */
    data: WriterTopicCreateManyInput | WriterTopicCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterTopic update
   */
  export type WriterTopicUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * The data needed to update a WriterTopic.
     */
    data: XOR<WriterTopicUpdateInput, WriterTopicUncheckedUpdateInput>
    /**
     * Choose, which WriterTopic to update.
     */
    where: WriterTopicWhereUniqueInput
  }

  /**
   * WriterTopic updateMany
   */
  export type WriterTopicUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterTopics.
     */
    data: XOR<WriterTopicUpdateManyMutationInput, WriterTopicUncheckedUpdateManyInput>
    /**
     * Filter which WriterTopics to update
     */
    where?: WriterTopicWhereInput
    /**
     * Limit how many WriterTopics to update.
     */
    limit?: number
  }

  /**
   * WriterTopic updateManyAndReturn
   */
  export type WriterTopicUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * The data used to update WriterTopics.
     */
    data: XOR<WriterTopicUpdateManyMutationInput, WriterTopicUncheckedUpdateManyInput>
    /**
     * Filter which WriterTopics to update
     */
    where?: WriterTopicWhereInput
    /**
     * Limit how many WriterTopics to update.
     */
    limit?: number
  }

  /**
   * WriterTopic upsert
   */
  export type WriterTopicUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * The filter to search for the WriterTopic to update in case it exists.
     */
    where: WriterTopicWhereUniqueInput
    /**
     * In case the WriterTopic found by the `where` argument doesn't exist, create a new WriterTopic with this data.
     */
    create: XOR<WriterTopicCreateInput, WriterTopicUncheckedCreateInput>
    /**
     * In case the WriterTopic was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterTopicUpdateInput, WriterTopicUncheckedUpdateInput>
  }

  /**
   * WriterTopic delete
   */
  export type WriterTopicDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
    /**
     * Filter which WriterTopic to delete.
     */
    where: WriterTopicWhereUniqueInput
  }

  /**
   * WriterTopic deleteMany
   */
  export type WriterTopicDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterTopics to delete
     */
    where?: WriterTopicWhereInput
    /**
     * Limit how many WriterTopics to delete.
     */
    limit?: number
  }

  /**
   * WriterTopic.sources
   */
  export type WriterTopic$sourcesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    where?: WriterSourceWhereInput
    orderBy?: WriterSourceOrderByWithRelationInput | WriterSourceOrderByWithRelationInput[]
    cursor?: WriterSourceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WriterSourceScalarFieldEnum | WriterSourceScalarFieldEnum[]
  }

  /**
   * WriterTopic without action
   */
  export type WriterTopicDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterTopic
     */
    select?: WriterTopicSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterTopic
     */
    omit?: WriterTopicOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterTopicInclude<ExtArgs> | null
  }


  /**
   * Model WriterSource
   */

  export type AggregateWriterSource = {
    _count: WriterSourceCountAggregateOutputType | null
    _avg: WriterSourceAvgAggregateOutputType | null
    _sum: WriterSourceSumAggregateOutputType | null
    _min: WriterSourceMinAggregateOutputType | null
    _max: WriterSourceMaxAggregateOutputType | null
  }

  export type WriterSourceAvgAggregateOutputType = {
    failures: number | null
  }

  export type WriterSourceSumAggregateOutputType = {
    failures: number | null
  }

  export type WriterSourceMinAggregateOutputType = {
    id: string | null
    topicId: string | null
    name: string | null
    feedUrl: string | null
    enabled: boolean | null
    lastOkAt: Date | null
    lastError: string | null
    failures: number | null
  }

  export type WriterSourceMaxAggregateOutputType = {
    id: string | null
    topicId: string | null
    name: string | null
    feedUrl: string | null
    enabled: boolean | null
    lastOkAt: Date | null
    lastError: string | null
    failures: number | null
  }

  export type WriterSourceCountAggregateOutputType = {
    id: number
    topicId: number
    name: number
    feedUrl: number
    enabled: number
    lastOkAt: number
    lastError: number
    failures: number
    _all: number
  }


  export type WriterSourceAvgAggregateInputType = {
    failures?: true
  }

  export type WriterSourceSumAggregateInputType = {
    failures?: true
  }

  export type WriterSourceMinAggregateInputType = {
    id?: true
    topicId?: true
    name?: true
    feedUrl?: true
    enabled?: true
    lastOkAt?: true
    lastError?: true
    failures?: true
  }

  export type WriterSourceMaxAggregateInputType = {
    id?: true
    topicId?: true
    name?: true
    feedUrl?: true
    enabled?: true
    lastOkAt?: true
    lastError?: true
    failures?: true
  }

  export type WriterSourceCountAggregateInputType = {
    id?: true
    topicId?: true
    name?: true
    feedUrl?: true
    enabled?: true
    lastOkAt?: true
    lastError?: true
    failures?: true
    _all?: true
  }

  export type WriterSourceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterSource to aggregate.
     */
    where?: WriterSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSources to fetch.
     */
    orderBy?: WriterSourceOrderByWithRelationInput | WriterSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterSources
    **/
    _count?: true | WriterSourceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WriterSourceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WriterSourceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterSourceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterSourceMaxAggregateInputType
  }

  export type GetWriterSourceAggregateType<T extends WriterSourceAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterSource]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterSource[P]>
      : GetScalarType<T[P], AggregateWriterSource[P]>
  }




  export type WriterSourceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterSourceWhereInput
    orderBy?: WriterSourceOrderByWithAggregationInput | WriterSourceOrderByWithAggregationInput[]
    by: WriterSourceScalarFieldEnum[] | WriterSourceScalarFieldEnum
    having?: WriterSourceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterSourceCountAggregateInputType | true
    _avg?: WriterSourceAvgAggregateInputType
    _sum?: WriterSourceSumAggregateInputType
    _min?: WriterSourceMinAggregateInputType
    _max?: WriterSourceMaxAggregateInputType
  }

  export type WriterSourceGroupByOutputType = {
    id: string
    topicId: string
    name: string
    feedUrl: string
    enabled: boolean
    lastOkAt: Date | null
    lastError: string | null
    failures: number
    _count: WriterSourceCountAggregateOutputType | null
    _avg: WriterSourceAvgAggregateOutputType | null
    _sum: WriterSourceSumAggregateOutputType | null
    _min: WriterSourceMinAggregateOutputType | null
    _max: WriterSourceMaxAggregateOutputType | null
  }

  type GetWriterSourceGroupByPayload<T extends WriterSourceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterSourceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterSourceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterSourceGroupByOutputType[P]>
            : GetScalarType<T[P], WriterSourceGroupByOutputType[P]>
        }
      >
    >


  export type WriterSourceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    topicId?: boolean
    name?: boolean
    feedUrl?: boolean
    enabled?: boolean
    lastOkAt?: boolean
    lastError?: boolean
    failures?: boolean
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
    headlines?: boolean | WriterSource$headlinesArgs<ExtArgs>
    _count?: boolean | WriterSourceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerSource"]>

  export type WriterSourceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    topicId?: boolean
    name?: boolean
    feedUrl?: boolean
    enabled?: boolean
    lastOkAt?: boolean
    lastError?: boolean
    failures?: boolean
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerSource"]>

  export type WriterSourceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    topicId?: boolean
    name?: boolean
    feedUrl?: boolean
    enabled?: boolean
    lastOkAt?: boolean
    lastError?: boolean
    failures?: boolean
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerSource"]>

  export type WriterSourceSelectScalar = {
    id?: boolean
    topicId?: boolean
    name?: boolean
    feedUrl?: boolean
    enabled?: boolean
    lastOkAt?: boolean
    lastError?: boolean
    failures?: boolean
  }

  export type WriterSourceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "topicId" | "name" | "feedUrl" | "enabled" | "lastOkAt" | "lastError" | "failures", ExtArgs["result"]["writerSource"]>
  export type WriterSourceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
    headlines?: boolean | WriterSource$headlinesArgs<ExtArgs>
    _count?: boolean | WriterSourceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WriterSourceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
  }
  export type WriterSourceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    topic?: boolean | WriterTopicDefaultArgs<ExtArgs>
  }

  export type $WriterSourcePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterSource"
    objects: {
      topic: Prisma.$WriterTopicPayload<ExtArgs>
      headlines: Prisma.$WriterHeadlinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      topicId: string
      name: string
      feedUrl: string
      enabled: boolean
      lastOkAt: Date | null
      lastError: string | null
      failures: number
    }, ExtArgs["result"]["writerSource"]>
    composites: {}
  }

  type WriterSourceGetPayload<S extends boolean | null | undefined | WriterSourceDefaultArgs> = $Result.GetResult<Prisma.$WriterSourcePayload, S>

  type WriterSourceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterSourceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterSourceCountAggregateInputType | true
    }

  export interface WriterSourceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterSource'], meta: { name: 'WriterSource' } }
    /**
     * Find zero or one WriterSource that matches the filter.
     * @param {WriterSourceFindUniqueArgs} args - Arguments to find a WriterSource
     * @example
     * // Get one WriterSource
     * const writerSource = await prisma.writerSource.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterSourceFindUniqueArgs>(args: SelectSubset<T, WriterSourceFindUniqueArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterSource that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterSourceFindUniqueOrThrowArgs} args - Arguments to find a WriterSource
     * @example
     * // Get one WriterSource
     * const writerSource = await prisma.writerSource.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterSourceFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterSourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterSource that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceFindFirstArgs} args - Arguments to find a WriterSource
     * @example
     * // Get one WriterSource
     * const writerSource = await prisma.writerSource.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterSourceFindFirstArgs>(args?: SelectSubset<T, WriterSourceFindFirstArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterSource that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceFindFirstOrThrowArgs} args - Arguments to find a WriterSource
     * @example
     * // Get one WriterSource
     * const writerSource = await prisma.writerSource.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterSourceFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterSourceFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterSources that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterSources
     * const writerSources = await prisma.writerSource.findMany()
     * 
     * // Get first 10 WriterSources
     * const writerSources = await prisma.writerSource.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerSourceWithIdOnly = await prisma.writerSource.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterSourceFindManyArgs>(args?: SelectSubset<T, WriterSourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterSource.
     * @param {WriterSourceCreateArgs} args - Arguments to create a WriterSource.
     * @example
     * // Create one WriterSource
     * const WriterSource = await prisma.writerSource.create({
     *   data: {
     *     // ... data to create a WriterSource
     *   }
     * })
     * 
     */
    create<T extends WriterSourceCreateArgs>(args: SelectSubset<T, WriterSourceCreateArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterSources.
     * @param {WriterSourceCreateManyArgs} args - Arguments to create many WriterSources.
     * @example
     * // Create many WriterSources
     * const writerSource = await prisma.writerSource.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterSourceCreateManyArgs>(args?: SelectSubset<T, WriterSourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterSources and returns the data saved in the database.
     * @param {WriterSourceCreateManyAndReturnArgs} args - Arguments to create many WriterSources.
     * @example
     * // Create many WriterSources
     * const writerSource = await prisma.writerSource.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterSources and only return the `id`
     * const writerSourceWithIdOnly = await prisma.writerSource.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterSourceCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterSourceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterSource.
     * @param {WriterSourceDeleteArgs} args - Arguments to delete one WriterSource.
     * @example
     * // Delete one WriterSource
     * const WriterSource = await prisma.writerSource.delete({
     *   where: {
     *     // ... filter to delete one WriterSource
     *   }
     * })
     * 
     */
    delete<T extends WriterSourceDeleteArgs>(args: SelectSubset<T, WriterSourceDeleteArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterSource.
     * @param {WriterSourceUpdateArgs} args - Arguments to update one WriterSource.
     * @example
     * // Update one WriterSource
     * const writerSource = await prisma.writerSource.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterSourceUpdateArgs>(args: SelectSubset<T, WriterSourceUpdateArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterSources.
     * @param {WriterSourceDeleteManyArgs} args - Arguments to filter WriterSources to delete.
     * @example
     * // Delete a few WriterSources
     * const { count } = await prisma.writerSource.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterSourceDeleteManyArgs>(args?: SelectSubset<T, WriterSourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterSources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterSources
     * const writerSource = await prisma.writerSource.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterSourceUpdateManyArgs>(args: SelectSubset<T, WriterSourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterSources and returns the data updated in the database.
     * @param {WriterSourceUpdateManyAndReturnArgs} args - Arguments to update many WriterSources.
     * @example
     * // Update many WriterSources
     * const writerSource = await prisma.writerSource.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterSources and only return the `id`
     * const writerSourceWithIdOnly = await prisma.writerSource.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterSourceUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterSourceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterSource.
     * @param {WriterSourceUpsertArgs} args - Arguments to update or create a WriterSource.
     * @example
     * // Update or create a WriterSource
     * const writerSource = await prisma.writerSource.upsert({
     *   create: {
     *     // ... data to create a WriterSource
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterSource we want to update
     *   }
     * })
     */
    upsert<T extends WriterSourceUpsertArgs>(args: SelectSubset<T, WriterSourceUpsertArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterSources.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceCountArgs} args - Arguments to filter WriterSources to count.
     * @example
     * // Count the number of WriterSources
     * const count = await prisma.writerSource.count({
     *   where: {
     *     // ... the filter for the WriterSources we want to count
     *   }
     * })
    **/
    count<T extends WriterSourceCountArgs>(
      args?: Subset<T, WriterSourceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterSourceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterSource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterSourceAggregateArgs>(args: Subset<T, WriterSourceAggregateArgs>): Prisma.PrismaPromise<GetWriterSourceAggregateType<T>>

    /**
     * Group by WriterSource.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterSourceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterSourceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterSourceGroupByArgs['orderBy'] }
        : { orderBy?: WriterSourceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterSourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterSourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterSource model
   */
  readonly fields: WriterSourceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterSource.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterSourceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    topic<T extends WriterTopicDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WriterTopicDefaultArgs<ExtArgs>>): Prisma__WriterTopicClient<$Result.GetResult<Prisma.$WriterTopicPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    headlines<T extends WriterSource$headlinesArgs<ExtArgs> = {}>(args?: Subset<T, WriterSource$headlinesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterSource model
   */
  interface WriterSourceFieldRefs {
    readonly id: FieldRef<"WriterSource", 'String'>
    readonly topicId: FieldRef<"WriterSource", 'String'>
    readonly name: FieldRef<"WriterSource", 'String'>
    readonly feedUrl: FieldRef<"WriterSource", 'String'>
    readonly enabled: FieldRef<"WriterSource", 'Boolean'>
    readonly lastOkAt: FieldRef<"WriterSource", 'DateTime'>
    readonly lastError: FieldRef<"WriterSource", 'String'>
    readonly failures: FieldRef<"WriterSource", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * WriterSource findUnique
   */
  export type WriterSourceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter, which WriterSource to fetch.
     */
    where: WriterSourceWhereUniqueInput
  }

  /**
   * WriterSource findUniqueOrThrow
   */
  export type WriterSourceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter, which WriterSource to fetch.
     */
    where: WriterSourceWhereUniqueInput
  }

  /**
   * WriterSource findFirst
   */
  export type WriterSourceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter, which WriterSource to fetch.
     */
    where?: WriterSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSources to fetch.
     */
    orderBy?: WriterSourceOrderByWithRelationInput | WriterSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterSources.
     */
    cursor?: WriterSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSources.
     */
    distinct?: WriterSourceScalarFieldEnum | WriterSourceScalarFieldEnum[]
  }

  /**
   * WriterSource findFirstOrThrow
   */
  export type WriterSourceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter, which WriterSource to fetch.
     */
    where?: WriterSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSources to fetch.
     */
    orderBy?: WriterSourceOrderByWithRelationInput | WriterSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterSources.
     */
    cursor?: WriterSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSources.
     */
    distinct?: WriterSourceScalarFieldEnum | WriterSourceScalarFieldEnum[]
  }

  /**
   * WriterSource findMany
   */
  export type WriterSourceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter, which WriterSources to fetch.
     */
    where?: WriterSourceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterSources to fetch.
     */
    orderBy?: WriterSourceOrderByWithRelationInput | WriterSourceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterSources.
     */
    cursor?: WriterSourceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterSources from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterSources.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterSources.
     */
    distinct?: WriterSourceScalarFieldEnum | WriterSourceScalarFieldEnum[]
  }

  /**
   * WriterSource create
   */
  export type WriterSourceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * The data needed to create a WriterSource.
     */
    data: XOR<WriterSourceCreateInput, WriterSourceUncheckedCreateInput>
  }

  /**
   * WriterSource createMany
   */
  export type WriterSourceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterSources.
     */
    data: WriterSourceCreateManyInput | WriterSourceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterSource createManyAndReturn
   */
  export type WriterSourceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * The data used to create many WriterSources.
     */
    data: WriterSourceCreateManyInput | WriterSourceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterSource update
   */
  export type WriterSourceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * The data needed to update a WriterSource.
     */
    data: XOR<WriterSourceUpdateInput, WriterSourceUncheckedUpdateInput>
    /**
     * Choose, which WriterSource to update.
     */
    where: WriterSourceWhereUniqueInput
  }

  /**
   * WriterSource updateMany
   */
  export type WriterSourceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterSources.
     */
    data: XOR<WriterSourceUpdateManyMutationInput, WriterSourceUncheckedUpdateManyInput>
    /**
     * Filter which WriterSources to update
     */
    where?: WriterSourceWhereInput
    /**
     * Limit how many WriterSources to update.
     */
    limit?: number
  }

  /**
   * WriterSource updateManyAndReturn
   */
  export type WriterSourceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * The data used to update WriterSources.
     */
    data: XOR<WriterSourceUpdateManyMutationInput, WriterSourceUncheckedUpdateManyInput>
    /**
     * Filter which WriterSources to update
     */
    where?: WriterSourceWhereInput
    /**
     * Limit how many WriterSources to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterSource upsert
   */
  export type WriterSourceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * The filter to search for the WriterSource to update in case it exists.
     */
    where: WriterSourceWhereUniqueInput
    /**
     * In case the WriterSource found by the `where` argument doesn't exist, create a new WriterSource with this data.
     */
    create: XOR<WriterSourceCreateInput, WriterSourceUncheckedCreateInput>
    /**
     * In case the WriterSource was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterSourceUpdateInput, WriterSourceUncheckedUpdateInput>
  }

  /**
   * WriterSource delete
   */
  export type WriterSourceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
    /**
     * Filter which WriterSource to delete.
     */
    where: WriterSourceWhereUniqueInput
  }

  /**
   * WriterSource deleteMany
   */
  export type WriterSourceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterSources to delete
     */
    where?: WriterSourceWhereInput
    /**
     * Limit how many WriterSources to delete.
     */
    limit?: number
  }

  /**
   * WriterSource.headlines
   */
  export type WriterSource$headlinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    where?: WriterHeadlineWhereInput
    orderBy?: WriterHeadlineOrderByWithRelationInput | WriterHeadlineOrderByWithRelationInput[]
    cursor?: WriterHeadlineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WriterHeadlineScalarFieldEnum | WriterHeadlineScalarFieldEnum[]
  }

  /**
   * WriterSource without action
   */
  export type WriterSourceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterSource
     */
    select?: WriterSourceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterSource
     */
    omit?: WriterSourceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterSourceInclude<ExtArgs> | null
  }


  /**
   * Model WriterHeadline
   */

  export type AggregateWriterHeadline = {
    _count: WriterHeadlineCountAggregateOutputType | null
    _min: WriterHeadlineMinAggregateOutputType | null
    _max: WriterHeadlineMaxAggregateOutputType | null
  }

  export type WriterHeadlineMinAggregateOutputType = {
    id: string | null
    sourceId: string | null
    url: string | null
    title: string | null
    summary: string | null
    fullText: string | null
    publishedAt: Date | null
    collectedAt: Date | null
  }

  export type WriterHeadlineMaxAggregateOutputType = {
    id: string | null
    sourceId: string | null
    url: string | null
    title: string | null
    summary: string | null
    fullText: string | null
    publishedAt: Date | null
    collectedAt: Date | null
  }

  export type WriterHeadlineCountAggregateOutputType = {
    id: number
    sourceId: number
    url: number
    title: number
    summary: number
    fullText: number
    publishedAt: number
    collectedAt: number
    _all: number
  }


  export type WriterHeadlineMinAggregateInputType = {
    id?: true
    sourceId?: true
    url?: true
    title?: true
    summary?: true
    fullText?: true
    publishedAt?: true
    collectedAt?: true
  }

  export type WriterHeadlineMaxAggregateInputType = {
    id?: true
    sourceId?: true
    url?: true
    title?: true
    summary?: true
    fullText?: true
    publishedAt?: true
    collectedAt?: true
  }

  export type WriterHeadlineCountAggregateInputType = {
    id?: true
    sourceId?: true
    url?: true
    title?: true
    summary?: true
    fullText?: true
    publishedAt?: true
    collectedAt?: true
    _all?: true
  }

  export type WriterHeadlineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterHeadline to aggregate.
     */
    where?: WriterHeadlineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterHeadlines to fetch.
     */
    orderBy?: WriterHeadlineOrderByWithRelationInput | WriterHeadlineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterHeadlineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterHeadlines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterHeadlines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterHeadlines
    **/
    _count?: true | WriterHeadlineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterHeadlineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterHeadlineMaxAggregateInputType
  }

  export type GetWriterHeadlineAggregateType<T extends WriterHeadlineAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterHeadline]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterHeadline[P]>
      : GetScalarType<T[P], AggregateWriterHeadline[P]>
  }




  export type WriterHeadlineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterHeadlineWhereInput
    orderBy?: WriterHeadlineOrderByWithAggregationInput | WriterHeadlineOrderByWithAggregationInput[]
    by: WriterHeadlineScalarFieldEnum[] | WriterHeadlineScalarFieldEnum
    having?: WriterHeadlineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterHeadlineCountAggregateInputType | true
    _min?: WriterHeadlineMinAggregateInputType
    _max?: WriterHeadlineMaxAggregateInputType
  }

  export type WriterHeadlineGroupByOutputType = {
    id: string
    sourceId: string
    url: string
    title: string
    summary: string
    fullText: string | null
    publishedAt: Date
    collectedAt: Date
    _count: WriterHeadlineCountAggregateOutputType | null
    _min: WriterHeadlineMinAggregateOutputType | null
    _max: WriterHeadlineMaxAggregateOutputType | null
  }

  type GetWriterHeadlineGroupByPayload<T extends WriterHeadlineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterHeadlineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterHeadlineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterHeadlineGroupByOutputType[P]>
            : GetScalarType<T[P], WriterHeadlineGroupByOutputType[P]>
        }
      >
    >


  export type WriterHeadlineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sourceId?: boolean
    url?: boolean
    title?: boolean
    summary?: boolean
    fullText?: boolean
    publishedAt?: boolean
    collectedAt?: boolean
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerHeadline"]>

  export type WriterHeadlineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sourceId?: boolean
    url?: boolean
    title?: boolean
    summary?: boolean
    fullText?: boolean
    publishedAt?: boolean
    collectedAt?: boolean
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerHeadline"]>

  export type WriterHeadlineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sourceId?: boolean
    url?: boolean
    title?: boolean
    summary?: boolean
    fullText?: boolean
    publishedAt?: boolean
    collectedAt?: boolean
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["writerHeadline"]>

  export type WriterHeadlineSelectScalar = {
    id?: boolean
    sourceId?: boolean
    url?: boolean
    title?: boolean
    summary?: boolean
    fullText?: boolean
    publishedAt?: boolean
    collectedAt?: boolean
  }

  export type WriterHeadlineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sourceId" | "url" | "title" | "summary" | "fullText" | "publishedAt" | "collectedAt", ExtArgs["result"]["writerHeadline"]>
  export type WriterHeadlineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }
  export type WriterHeadlineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }
  export type WriterHeadlineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    source?: boolean | WriterSourceDefaultArgs<ExtArgs>
  }

  export type $WriterHeadlinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterHeadline"
    objects: {
      source: Prisma.$WriterSourcePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sourceId: string
      url: string
      title: string
      summary: string
      fullText: string | null
      publishedAt: Date
      collectedAt: Date
    }, ExtArgs["result"]["writerHeadline"]>
    composites: {}
  }

  type WriterHeadlineGetPayload<S extends boolean | null | undefined | WriterHeadlineDefaultArgs> = $Result.GetResult<Prisma.$WriterHeadlinePayload, S>

  type WriterHeadlineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterHeadlineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterHeadlineCountAggregateInputType | true
    }

  export interface WriterHeadlineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterHeadline'], meta: { name: 'WriterHeadline' } }
    /**
     * Find zero or one WriterHeadline that matches the filter.
     * @param {WriterHeadlineFindUniqueArgs} args - Arguments to find a WriterHeadline
     * @example
     * // Get one WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterHeadlineFindUniqueArgs>(args: SelectSubset<T, WriterHeadlineFindUniqueArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterHeadline that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterHeadlineFindUniqueOrThrowArgs} args - Arguments to find a WriterHeadline
     * @example
     * // Get one WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterHeadlineFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterHeadlineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterHeadline that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineFindFirstArgs} args - Arguments to find a WriterHeadline
     * @example
     * // Get one WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterHeadlineFindFirstArgs>(args?: SelectSubset<T, WriterHeadlineFindFirstArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterHeadline that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineFindFirstOrThrowArgs} args - Arguments to find a WriterHeadline
     * @example
     * // Get one WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterHeadlineFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterHeadlineFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterHeadlines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterHeadlines
     * const writerHeadlines = await prisma.writerHeadline.findMany()
     * 
     * // Get first 10 WriterHeadlines
     * const writerHeadlines = await prisma.writerHeadline.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerHeadlineWithIdOnly = await prisma.writerHeadline.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterHeadlineFindManyArgs>(args?: SelectSubset<T, WriterHeadlineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterHeadline.
     * @param {WriterHeadlineCreateArgs} args - Arguments to create a WriterHeadline.
     * @example
     * // Create one WriterHeadline
     * const WriterHeadline = await prisma.writerHeadline.create({
     *   data: {
     *     // ... data to create a WriterHeadline
     *   }
     * })
     * 
     */
    create<T extends WriterHeadlineCreateArgs>(args: SelectSubset<T, WriterHeadlineCreateArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterHeadlines.
     * @param {WriterHeadlineCreateManyArgs} args - Arguments to create many WriterHeadlines.
     * @example
     * // Create many WriterHeadlines
     * const writerHeadline = await prisma.writerHeadline.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterHeadlineCreateManyArgs>(args?: SelectSubset<T, WriterHeadlineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterHeadlines and returns the data saved in the database.
     * @param {WriterHeadlineCreateManyAndReturnArgs} args - Arguments to create many WriterHeadlines.
     * @example
     * // Create many WriterHeadlines
     * const writerHeadline = await prisma.writerHeadline.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterHeadlines and only return the `id`
     * const writerHeadlineWithIdOnly = await prisma.writerHeadline.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterHeadlineCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterHeadlineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterHeadline.
     * @param {WriterHeadlineDeleteArgs} args - Arguments to delete one WriterHeadline.
     * @example
     * // Delete one WriterHeadline
     * const WriterHeadline = await prisma.writerHeadline.delete({
     *   where: {
     *     // ... filter to delete one WriterHeadline
     *   }
     * })
     * 
     */
    delete<T extends WriterHeadlineDeleteArgs>(args: SelectSubset<T, WriterHeadlineDeleteArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterHeadline.
     * @param {WriterHeadlineUpdateArgs} args - Arguments to update one WriterHeadline.
     * @example
     * // Update one WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterHeadlineUpdateArgs>(args: SelectSubset<T, WriterHeadlineUpdateArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterHeadlines.
     * @param {WriterHeadlineDeleteManyArgs} args - Arguments to filter WriterHeadlines to delete.
     * @example
     * // Delete a few WriterHeadlines
     * const { count } = await prisma.writerHeadline.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterHeadlineDeleteManyArgs>(args?: SelectSubset<T, WriterHeadlineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterHeadlines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterHeadlines
     * const writerHeadline = await prisma.writerHeadline.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterHeadlineUpdateManyArgs>(args: SelectSubset<T, WriterHeadlineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterHeadlines and returns the data updated in the database.
     * @param {WriterHeadlineUpdateManyAndReturnArgs} args - Arguments to update many WriterHeadlines.
     * @example
     * // Update many WriterHeadlines
     * const writerHeadline = await prisma.writerHeadline.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterHeadlines and only return the `id`
     * const writerHeadlineWithIdOnly = await prisma.writerHeadline.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterHeadlineUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterHeadlineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterHeadline.
     * @param {WriterHeadlineUpsertArgs} args - Arguments to update or create a WriterHeadline.
     * @example
     * // Update or create a WriterHeadline
     * const writerHeadline = await prisma.writerHeadline.upsert({
     *   create: {
     *     // ... data to create a WriterHeadline
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterHeadline we want to update
     *   }
     * })
     */
    upsert<T extends WriterHeadlineUpsertArgs>(args: SelectSubset<T, WriterHeadlineUpsertArgs<ExtArgs>>): Prisma__WriterHeadlineClient<$Result.GetResult<Prisma.$WriterHeadlinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterHeadlines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineCountArgs} args - Arguments to filter WriterHeadlines to count.
     * @example
     * // Count the number of WriterHeadlines
     * const count = await prisma.writerHeadline.count({
     *   where: {
     *     // ... the filter for the WriterHeadlines we want to count
     *   }
     * })
    **/
    count<T extends WriterHeadlineCountArgs>(
      args?: Subset<T, WriterHeadlineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterHeadlineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterHeadline.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterHeadlineAggregateArgs>(args: Subset<T, WriterHeadlineAggregateArgs>): Prisma.PrismaPromise<GetWriterHeadlineAggregateType<T>>

    /**
     * Group by WriterHeadline.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterHeadlineGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterHeadlineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterHeadlineGroupByArgs['orderBy'] }
        : { orderBy?: WriterHeadlineGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterHeadlineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterHeadlineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterHeadline model
   */
  readonly fields: WriterHeadlineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterHeadline.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterHeadlineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    source<T extends WriterSourceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WriterSourceDefaultArgs<ExtArgs>>): Prisma__WriterSourceClient<$Result.GetResult<Prisma.$WriterSourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterHeadline model
   */
  interface WriterHeadlineFieldRefs {
    readonly id: FieldRef<"WriterHeadline", 'String'>
    readonly sourceId: FieldRef<"WriterHeadline", 'String'>
    readonly url: FieldRef<"WriterHeadline", 'String'>
    readonly title: FieldRef<"WriterHeadline", 'String'>
    readonly summary: FieldRef<"WriterHeadline", 'String'>
    readonly fullText: FieldRef<"WriterHeadline", 'String'>
    readonly publishedAt: FieldRef<"WriterHeadline", 'DateTime'>
    readonly collectedAt: FieldRef<"WriterHeadline", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WriterHeadline findUnique
   */
  export type WriterHeadlineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter, which WriterHeadline to fetch.
     */
    where: WriterHeadlineWhereUniqueInput
  }

  /**
   * WriterHeadline findUniqueOrThrow
   */
  export type WriterHeadlineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter, which WriterHeadline to fetch.
     */
    where: WriterHeadlineWhereUniqueInput
  }

  /**
   * WriterHeadline findFirst
   */
  export type WriterHeadlineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter, which WriterHeadline to fetch.
     */
    where?: WriterHeadlineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterHeadlines to fetch.
     */
    orderBy?: WriterHeadlineOrderByWithRelationInput | WriterHeadlineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterHeadlines.
     */
    cursor?: WriterHeadlineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterHeadlines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterHeadlines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterHeadlines.
     */
    distinct?: WriterHeadlineScalarFieldEnum | WriterHeadlineScalarFieldEnum[]
  }

  /**
   * WriterHeadline findFirstOrThrow
   */
  export type WriterHeadlineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter, which WriterHeadline to fetch.
     */
    where?: WriterHeadlineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterHeadlines to fetch.
     */
    orderBy?: WriterHeadlineOrderByWithRelationInput | WriterHeadlineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterHeadlines.
     */
    cursor?: WriterHeadlineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterHeadlines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterHeadlines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterHeadlines.
     */
    distinct?: WriterHeadlineScalarFieldEnum | WriterHeadlineScalarFieldEnum[]
  }

  /**
   * WriterHeadline findMany
   */
  export type WriterHeadlineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter, which WriterHeadlines to fetch.
     */
    where?: WriterHeadlineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterHeadlines to fetch.
     */
    orderBy?: WriterHeadlineOrderByWithRelationInput | WriterHeadlineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterHeadlines.
     */
    cursor?: WriterHeadlineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterHeadlines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterHeadlines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterHeadlines.
     */
    distinct?: WriterHeadlineScalarFieldEnum | WriterHeadlineScalarFieldEnum[]
  }

  /**
   * WriterHeadline create
   */
  export type WriterHeadlineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * The data needed to create a WriterHeadline.
     */
    data: XOR<WriterHeadlineCreateInput, WriterHeadlineUncheckedCreateInput>
  }

  /**
   * WriterHeadline createMany
   */
  export type WriterHeadlineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterHeadlines.
     */
    data: WriterHeadlineCreateManyInput | WriterHeadlineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterHeadline createManyAndReturn
   */
  export type WriterHeadlineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * The data used to create many WriterHeadlines.
     */
    data: WriterHeadlineCreateManyInput | WriterHeadlineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterHeadline update
   */
  export type WriterHeadlineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * The data needed to update a WriterHeadline.
     */
    data: XOR<WriterHeadlineUpdateInput, WriterHeadlineUncheckedUpdateInput>
    /**
     * Choose, which WriterHeadline to update.
     */
    where: WriterHeadlineWhereUniqueInput
  }

  /**
   * WriterHeadline updateMany
   */
  export type WriterHeadlineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterHeadlines.
     */
    data: XOR<WriterHeadlineUpdateManyMutationInput, WriterHeadlineUncheckedUpdateManyInput>
    /**
     * Filter which WriterHeadlines to update
     */
    where?: WriterHeadlineWhereInput
    /**
     * Limit how many WriterHeadlines to update.
     */
    limit?: number
  }

  /**
   * WriterHeadline updateManyAndReturn
   */
  export type WriterHeadlineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * The data used to update WriterHeadlines.
     */
    data: XOR<WriterHeadlineUpdateManyMutationInput, WriterHeadlineUncheckedUpdateManyInput>
    /**
     * Filter which WriterHeadlines to update
     */
    where?: WriterHeadlineWhereInput
    /**
     * Limit how many WriterHeadlines to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterHeadline upsert
   */
  export type WriterHeadlineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * The filter to search for the WriterHeadline to update in case it exists.
     */
    where: WriterHeadlineWhereUniqueInput
    /**
     * In case the WriterHeadline found by the `where` argument doesn't exist, create a new WriterHeadline with this data.
     */
    create: XOR<WriterHeadlineCreateInput, WriterHeadlineUncheckedCreateInput>
    /**
     * In case the WriterHeadline was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterHeadlineUpdateInput, WriterHeadlineUncheckedUpdateInput>
  }

  /**
   * WriterHeadline delete
   */
  export type WriterHeadlineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
    /**
     * Filter which WriterHeadline to delete.
     */
    where: WriterHeadlineWhereUniqueInput
  }

  /**
   * WriterHeadline deleteMany
   */
  export type WriterHeadlineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterHeadlines to delete
     */
    where?: WriterHeadlineWhereInput
    /**
     * Limit how many WriterHeadlines to delete.
     */
    limit?: number
  }

  /**
   * WriterHeadline without action
   */
  export type WriterHeadlineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterHeadline
     */
    select?: WriterHeadlineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterHeadline
     */
    omit?: WriterHeadlineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterHeadlineInclude<ExtArgs> | null
  }


  /**
   * Model WriterRun
   */

  export type AggregateWriterRun = {
    _count: WriterRunCountAggregateOutputType | null
    _avg: WriterRunAvgAggregateOutputType | null
    _sum: WriterRunSumAggregateOutputType | null
    _min: WriterRunMinAggregateOutputType | null
    _max: WriterRunMaxAggregateOutputType | null
  }

  export type WriterRunAvgAggregateOutputType = {
    attempts: number | null
    requests: number | null
    costUsd: number | null
  }

  export type WriterRunSumAggregateOutputType = {
    attempts: number | null
    requests: number | null
    costUsd: number | null
  }

  export type WriterRunMinAggregateOutputType = {
    id: string | null
    slot: string | null
    trigger: string | null
    status: string | null
    step: string | null
    attempts: number | null
    requests: number | null
    costUsd: number | null
    topicId: string | null
    topicName: string | null
    storyTitle: string | null
    storyAt: Date | null
    voice: string | null
    note: string | null
    lockedUntil: Date | null
    startedAt: Date | null
    finishedAt: Date | null
    postId: string | null
    firstPublishedAt: Date | null
  }

  export type WriterRunMaxAggregateOutputType = {
    id: string | null
    slot: string | null
    trigger: string | null
    status: string | null
    step: string | null
    attempts: number | null
    requests: number | null
    costUsd: number | null
    topicId: string | null
    topicName: string | null
    storyTitle: string | null
    storyAt: Date | null
    voice: string | null
    note: string | null
    lockedUntil: Date | null
    startedAt: Date | null
    finishedAt: Date | null
    postId: string | null
    firstPublishedAt: Date | null
  }

  export type WriterRunCountAggregateOutputType = {
    id: number
    slot: number
    trigger: number
    status: number
    step: number
    state: number
    attempts: number
    requests: number
    costUsd: number
    modelsUsed: number
    topicId: number
    topicName: number
    storyTitle: number
    storyAt: number
    voice: number
    sources: number
    warnings: number
    note: number
    lockedUntil: number
    startedAt: number
    finishedAt: number
    postId: number
    firstPublishedAt: number
    _all: number
  }


  export type WriterRunAvgAggregateInputType = {
    attempts?: true
    requests?: true
    costUsd?: true
  }

  export type WriterRunSumAggregateInputType = {
    attempts?: true
    requests?: true
    costUsd?: true
  }

  export type WriterRunMinAggregateInputType = {
    id?: true
    slot?: true
    trigger?: true
    status?: true
    step?: true
    attempts?: true
    requests?: true
    costUsd?: true
    topicId?: true
    topicName?: true
    storyTitle?: true
    storyAt?: true
    voice?: true
    note?: true
    lockedUntil?: true
    startedAt?: true
    finishedAt?: true
    postId?: true
    firstPublishedAt?: true
  }

  export type WriterRunMaxAggregateInputType = {
    id?: true
    slot?: true
    trigger?: true
    status?: true
    step?: true
    attempts?: true
    requests?: true
    costUsd?: true
    topicId?: true
    topicName?: true
    storyTitle?: true
    storyAt?: true
    voice?: true
    note?: true
    lockedUntil?: true
    startedAt?: true
    finishedAt?: true
    postId?: true
    firstPublishedAt?: true
  }

  export type WriterRunCountAggregateInputType = {
    id?: true
    slot?: true
    trigger?: true
    status?: true
    step?: true
    state?: true
    attempts?: true
    requests?: true
    costUsd?: true
    modelsUsed?: true
    topicId?: true
    topicName?: true
    storyTitle?: true
    storyAt?: true
    voice?: true
    sources?: true
    warnings?: true
    note?: true
    lockedUntil?: true
    startedAt?: true
    finishedAt?: true
    postId?: true
    firstPublishedAt?: true
    _all?: true
  }

  export type WriterRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterRun to aggregate.
     */
    where?: WriterRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterRuns to fetch.
     */
    orderBy?: WriterRunOrderByWithRelationInput | WriterRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WriterRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WriterRuns
    **/
    _count?: true | WriterRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WriterRunAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WriterRunSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WriterRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WriterRunMaxAggregateInputType
  }

  export type GetWriterRunAggregateType<T extends WriterRunAggregateArgs> = {
        [P in keyof T & keyof AggregateWriterRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWriterRun[P]>
      : GetScalarType<T[P], AggregateWriterRun[P]>
  }




  export type WriterRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WriterRunWhereInput
    orderBy?: WriterRunOrderByWithAggregationInput | WriterRunOrderByWithAggregationInput[]
    by: WriterRunScalarFieldEnum[] | WriterRunScalarFieldEnum
    having?: WriterRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WriterRunCountAggregateInputType | true
    _avg?: WriterRunAvgAggregateInputType
    _sum?: WriterRunSumAggregateInputType
    _min?: WriterRunMinAggregateInputType
    _max?: WriterRunMaxAggregateInputType
  }

  export type WriterRunGroupByOutputType = {
    id: string
    slot: string
    trigger: string
    status: string
    step: string
    state: JsonValue
    attempts: number
    requests: number
    costUsd: number
    modelsUsed: string[]
    topicId: string | null
    topicName: string | null
    storyTitle: string | null
    storyAt: Date | null
    voice: string | null
    sources: JsonValue
    warnings: string[]
    note: string | null
    lockedUntil: Date | null
    startedAt: Date
    finishedAt: Date | null
    postId: string | null
    firstPublishedAt: Date | null
    _count: WriterRunCountAggregateOutputType | null
    _avg: WriterRunAvgAggregateOutputType | null
    _sum: WriterRunSumAggregateOutputType | null
    _min: WriterRunMinAggregateOutputType | null
    _max: WriterRunMaxAggregateOutputType | null
  }

  type GetWriterRunGroupByPayload<T extends WriterRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WriterRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WriterRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WriterRunGroupByOutputType[P]>
            : GetScalarType<T[P], WriterRunGroupByOutputType[P]>
        }
      >
    >


  export type WriterRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slot?: boolean
    trigger?: boolean
    status?: boolean
    step?: boolean
    state?: boolean
    attempts?: boolean
    requests?: boolean
    costUsd?: boolean
    modelsUsed?: boolean
    topicId?: boolean
    topicName?: boolean
    storyTitle?: boolean
    storyAt?: boolean
    voice?: boolean
    sources?: boolean
    warnings?: boolean
    note?: boolean
    lockedUntil?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    postId?: boolean
    firstPublishedAt?: boolean
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }, ExtArgs["result"]["writerRun"]>

  export type WriterRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slot?: boolean
    trigger?: boolean
    status?: boolean
    step?: boolean
    state?: boolean
    attempts?: boolean
    requests?: boolean
    costUsd?: boolean
    modelsUsed?: boolean
    topicId?: boolean
    topicName?: boolean
    storyTitle?: boolean
    storyAt?: boolean
    voice?: boolean
    sources?: boolean
    warnings?: boolean
    note?: boolean
    lockedUntil?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    postId?: boolean
    firstPublishedAt?: boolean
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }, ExtArgs["result"]["writerRun"]>

  export type WriterRunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slot?: boolean
    trigger?: boolean
    status?: boolean
    step?: boolean
    state?: boolean
    attempts?: boolean
    requests?: boolean
    costUsd?: boolean
    modelsUsed?: boolean
    topicId?: boolean
    topicName?: boolean
    storyTitle?: boolean
    storyAt?: boolean
    voice?: boolean
    sources?: boolean
    warnings?: boolean
    note?: boolean
    lockedUntil?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    postId?: boolean
    firstPublishedAt?: boolean
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }, ExtArgs["result"]["writerRun"]>

  export type WriterRunSelectScalar = {
    id?: boolean
    slot?: boolean
    trigger?: boolean
    status?: boolean
    step?: boolean
    state?: boolean
    attempts?: boolean
    requests?: boolean
    costUsd?: boolean
    modelsUsed?: boolean
    topicId?: boolean
    topicName?: boolean
    storyTitle?: boolean
    storyAt?: boolean
    voice?: boolean
    sources?: boolean
    warnings?: boolean
    note?: boolean
    lockedUntil?: boolean
    startedAt?: boolean
    finishedAt?: boolean
    postId?: boolean
    firstPublishedAt?: boolean
  }

  export type WriterRunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slot" | "trigger" | "status" | "step" | "state" | "attempts" | "requests" | "costUsd" | "modelsUsed" | "topicId" | "topicName" | "storyTitle" | "storyAt" | "voice" | "sources" | "warnings" | "note" | "lockedUntil" | "startedAt" | "finishedAt" | "postId" | "firstPublishedAt", ExtArgs["result"]["writerRun"]>
  export type WriterRunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }
  export type WriterRunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }
  export type WriterRunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | WriterRun$postArgs<ExtArgs>
  }

  export type $WriterRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WriterRun"
    objects: {
      post: Prisma.$PostPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slot: string
      trigger: string
      status: string
      step: string
      state: Prisma.JsonValue
      attempts: number
      requests: number
      costUsd: number
      modelsUsed: string[]
      topicId: string | null
      topicName: string | null
      storyTitle: string | null
      storyAt: Date | null
      voice: string | null
      sources: Prisma.JsonValue
      warnings: string[]
      note: string | null
      lockedUntil: Date | null
      startedAt: Date
      finishedAt: Date | null
      postId: string | null
      firstPublishedAt: Date | null
    }, ExtArgs["result"]["writerRun"]>
    composites: {}
  }

  type WriterRunGetPayload<S extends boolean | null | undefined | WriterRunDefaultArgs> = $Result.GetResult<Prisma.$WriterRunPayload, S>

  type WriterRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WriterRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WriterRunCountAggregateInputType | true
    }

  export interface WriterRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WriterRun'], meta: { name: 'WriterRun' } }
    /**
     * Find zero or one WriterRun that matches the filter.
     * @param {WriterRunFindUniqueArgs} args - Arguments to find a WriterRun
     * @example
     * // Get one WriterRun
     * const writerRun = await prisma.writerRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WriterRunFindUniqueArgs>(args: SelectSubset<T, WriterRunFindUniqueArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WriterRun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WriterRunFindUniqueOrThrowArgs} args - Arguments to find a WriterRun
     * @example
     * // Get one WriterRun
     * const writerRun = await prisma.writerRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WriterRunFindUniqueOrThrowArgs>(args: SelectSubset<T, WriterRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunFindFirstArgs} args - Arguments to find a WriterRun
     * @example
     * // Get one WriterRun
     * const writerRun = await prisma.writerRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WriterRunFindFirstArgs>(args?: SelectSubset<T, WriterRunFindFirstArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WriterRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunFindFirstOrThrowArgs} args - Arguments to find a WriterRun
     * @example
     * // Get one WriterRun
     * const writerRun = await prisma.writerRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WriterRunFindFirstOrThrowArgs>(args?: SelectSubset<T, WriterRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WriterRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WriterRuns
     * const writerRuns = await prisma.writerRun.findMany()
     * 
     * // Get first 10 WriterRuns
     * const writerRuns = await prisma.writerRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const writerRunWithIdOnly = await prisma.writerRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WriterRunFindManyArgs>(args?: SelectSubset<T, WriterRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WriterRun.
     * @param {WriterRunCreateArgs} args - Arguments to create a WriterRun.
     * @example
     * // Create one WriterRun
     * const WriterRun = await prisma.writerRun.create({
     *   data: {
     *     // ... data to create a WriterRun
     *   }
     * })
     * 
     */
    create<T extends WriterRunCreateArgs>(args: SelectSubset<T, WriterRunCreateArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WriterRuns.
     * @param {WriterRunCreateManyArgs} args - Arguments to create many WriterRuns.
     * @example
     * // Create many WriterRuns
     * const writerRun = await prisma.writerRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WriterRunCreateManyArgs>(args?: SelectSubset<T, WriterRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WriterRuns and returns the data saved in the database.
     * @param {WriterRunCreateManyAndReturnArgs} args - Arguments to create many WriterRuns.
     * @example
     * // Create many WriterRuns
     * const writerRun = await prisma.writerRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WriterRuns and only return the `id`
     * const writerRunWithIdOnly = await prisma.writerRun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WriterRunCreateManyAndReturnArgs>(args?: SelectSubset<T, WriterRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WriterRun.
     * @param {WriterRunDeleteArgs} args - Arguments to delete one WriterRun.
     * @example
     * // Delete one WriterRun
     * const WriterRun = await prisma.writerRun.delete({
     *   where: {
     *     // ... filter to delete one WriterRun
     *   }
     * })
     * 
     */
    delete<T extends WriterRunDeleteArgs>(args: SelectSubset<T, WriterRunDeleteArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WriterRun.
     * @param {WriterRunUpdateArgs} args - Arguments to update one WriterRun.
     * @example
     * // Update one WriterRun
     * const writerRun = await prisma.writerRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WriterRunUpdateArgs>(args: SelectSubset<T, WriterRunUpdateArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WriterRuns.
     * @param {WriterRunDeleteManyArgs} args - Arguments to filter WriterRuns to delete.
     * @example
     * // Delete a few WriterRuns
     * const { count } = await prisma.writerRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WriterRunDeleteManyArgs>(args?: SelectSubset<T, WriterRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WriterRuns
     * const writerRun = await prisma.writerRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WriterRunUpdateManyArgs>(args: SelectSubset<T, WriterRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WriterRuns and returns the data updated in the database.
     * @param {WriterRunUpdateManyAndReturnArgs} args - Arguments to update many WriterRuns.
     * @example
     * // Update many WriterRuns
     * const writerRun = await prisma.writerRun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WriterRuns and only return the `id`
     * const writerRunWithIdOnly = await prisma.writerRun.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WriterRunUpdateManyAndReturnArgs>(args: SelectSubset<T, WriterRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WriterRun.
     * @param {WriterRunUpsertArgs} args - Arguments to update or create a WriterRun.
     * @example
     * // Update or create a WriterRun
     * const writerRun = await prisma.writerRun.upsert({
     *   create: {
     *     // ... data to create a WriterRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WriterRun we want to update
     *   }
     * })
     */
    upsert<T extends WriterRunUpsertArgs>(args: SelectSubset<T, WriterRunUpsertArgs<ExtArgs>>): Prisma__WriterRunClient<$Result.GetResult<Prisma.$WriterRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WriterRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunCountArgs} args - Arguments to filter WriterRuns to count.
     * @example
     * // Count the number of WriterRuns
     * const count = await prisma.writerRun.count({
     *   where: {
     *     // ... the filter for the WriterRuns we want to count
     *   }
     * })
    **/
    count<T extends WriterRunCountArgs>(
      args?: Subset<T, WriterRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WriterRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WriterRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WriterRunAggregateArgs>(args: Subset<T, WriterRunAggregateArgs>): Prisma.PrismaPromise<GetWriterRunAggregateType<T>>

    /**
     * Group by WriterRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WriterRunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WriterRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WriterRunGroupByArgs['orderBy'] }
        : { orderBy?: WriterRunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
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
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WriterRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWriterRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WriterRun model
   */
  readonly fields: WriterRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WriterRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WriterRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends WriterRun$postArgs<ExtArgs> = {}>(args?: Subset<T, WriterRun$postArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WriterRun model
   */
  interface WriterRunFieldRefs {
    readonly id: FieldRef<"WriterRun", 'String'>
    readonly slot: FieldRef<"WriterRun", 'String'>
    readonly trigger: FieldRef<"WriterRun", 'String'>
    readonly status: FieldRef<"WriterRun", 'String'>
    readonly step: FieldRef<"WriterRun", 'String'>
    readonly state: FieldRef<"WriterRun", 'Json'>
    readonly attempts: FieldRef<"WriterRun", 'Int'>
    readonly requests: FieldRef<"WriterRun", 'Int'>
    readonly costUsd: FieldRef<"WriterRun", 'Float'>
    readonly modelsUsed: FieldRef<"WriterRun", 'String[]'>
    readonly topicId: FieldRef<"WriterRun", 'String'>
    readonly topicName: FieldRef<"WriterRun", 'String'>
    readonly storyTitle: FieldRef<"WriterRun", 'String'>
    readonly storyAt: FieldRef<"WriterRun", 'DateTime'>
    readonly voice: FieldRef<"WriterRun", 'String'>
    readonly sources: FieldRef<"WriterRun", 'Json'>
    readonly warnings: FieldRef<"WriterRun", 'String[]'>
    readonly note: FieldRef<"WriterRun", 'String'>
    readonly lockedUntil: FieldRef<"WriterRun", 'DateTime'>
    readonly startedAt: FieldRef<"WriterRun", 'DateTime'>
    readonly finishedAt: FieldRef<"WriterRun", 'DateTime'>
    readonly postId: FieldRef<"WriterRun", 'String'>
    readonly firstPublishedAt: FieldRef<"WriterRun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WriterRun findUnique
   */
  export type WriterRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter, which WriterRun to fetch.
     */
    where: WriterRunWhereUniqueInput
  }

  /**
   * WriterRun findUniqueOrThrow
   */
  export type WriterRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter, which WriterRun to fetch.
     */
    where: WriterRunWhereUniqueInput
  }

  /**
   * WriterRun findFirst
   */
  export type WriterRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter, which WriterRun to fetch.
     */
    where?: WriterRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterRuns to fetch.
     */
    orderBy?: WriterRunOrderByWithRelationInput | WriterRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterRuns.
     */
    cursor?: WriterRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterRuns.
     */
    distinct?: WriterRunScalarFieldEnum | WriterRunScalarFieldEnum[]
  }

  /**
   * WriterRun findFirstOrThrow
   */
  export type WriterRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter, which WriterRun to fetch.
     */
    where?: WriterRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterRuns to fetch.
     */
    orderBy?: WriterRunOrderByWithRelationInput | WriterRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WriterRuns.
     */
    cursor?: WriterRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterRuns.
     */
    distinct?: WriterRunScalarFieldEnum | WriterRunScalarFieldEnum[]
  }

  /**
   * WriterRun findMany
   */
  export type WriterRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter, which WriterRuns to fetch.
     */
    where?: WriterRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WriterRuns to fetch.
     */
    orderBy?: WriterRunOrderByWithRelationInput | WriterRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WriterRuns.
     */
    cursor?: WriterRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WriterRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WriterRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WriterRuns.
     */
    distinct?: WriterRunScalarFieldEnum | WriterRunScalarFieldEnum[]
  }

  /**
   * WriterRun create
   */
  export type WriterRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * The data needed to create a WriterRun.
     */
    data: XOR<WriterRunCreateInput, WriterRunUncheckedCreateInput>
  }

  /**
   * WriterRun createMany
   */
  export type WriterRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WriterRuns.
     */
    data: WriterRunCreateManyInput | WriterRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WriterRun createManyAndReturn
   */
  export type WriterRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * The data used to create many WriterRuns.
     */
    data: WriterRunCreateManyInput | WriterRunCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterRun update
   */
  export type WriterRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * The data needed to update a WriterRun.
     */
    data: XOR<WriterRunUpdateInput, WriterRunUncheckedUpdateInput>
    /**
     * Choose, which WriterRun to update.
     */
    where: WriterRunWhereUniqueInput
  }

  /**
   * WriterRun updateMany
   */
  export type WriterRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WriterRuns.
     */
    data: XOR<WriterRunUpdateManyMutationInput, WriterRunUncheckedUpdateManyInput>
    /**
     * Filter which WriterRuns to update
     */
    where?: WriterRunWhereInput
    /**
     * Limit how many WriterRuns to update.
     */
    limit?: number
  }

  /**
   * WriterRun updateManyAndReturn
   */
  export type WriterRunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * The data used to update WriterRuns.
     */
    data: XOR<WriterRunUpdateManyMutationInput, WriterRunUncheckedUpdateManyInput>
    /**
     * Filter which WriterRuns to update
     */
    where?: WriterRunWhereInput
    /**
     * Limit how many WriterRuns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WriterRun upsert
   */
  export type WriterRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * The filter to search for the WriterRun to update in case it exists.
     */
    where: WriterRunWhereUniqueInput
    /**
     * In case the WriterRun found by the `where` argument doesn't exist, create a new WriterRun with this data.
     */
    create: XOR<WriterRunCreateInput, WriterRunUncheckedCreateInput>
    /**
     * In case the WriterRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WriterRunUpdateInput, WriterRunUncheckedUpdateInput>
  }

  /**
   * WriterRun delete
   */
  export type WriterRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
    /**
     * Filter which WriterRun to delete.
     */
    where: WriterRunWhereUniqueInput
  }

  /**
   * WriterRun deleteMany
   */
  export type WriterRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WriterRuns to delete
     */
    where?: WriterRunWhereInput
    /**
     * Limit how many WriterRuns to delete.
     */
    limit?: number
  }

  /**
   * WriterRun.post
   */
  export type WriterRun$postArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
  }

  /**
   * WriterRun without action
   */
  export type WriterRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WriterRun
     */
    select?: WriterRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WriterRun
     */
    omit?: WriterRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WriterRunInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const PostScalarFieldEnum: {
    id: 'id',
    title: 'title',
    slug: 'slug',
    content: 'content',
    excerpt: 'excerpt',
    coverImage: 'coverImage',
    category: 'category',
    published: 'published',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    authorId: 'authorId',
    views: 'views'
  };

  export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum]


  export const PostDayScalarFieldEnum: {
    postId: 'postId',
    day: 'day',
    views: 'views'
  };

  export type PostDayScalarFieldEnum = (typeof PostDayScalarFieldEnum)[keyof typeof PostDayScalarFieldEnum]


  export const CommentScalarFieldEnum: {
    id: 'id',
    content: 'content',
    name: 'name',
    email: 'email',
    isHidden: 'isHidden',
    createdAt: 'createdAt',
    postId: 'postId'
  };

  export type CommentScalarFieldEnum = (typeof CommentScalarFieldEnum)[keyof typeof CommentScalarFieldEnum]


  export const JobScalarFieldEnum: {
    id: 'id',
    title: 'title',
    slug: 'slug',
    company: 'company',
    location: 'location',
    type: 'type',
    salary: 'salary',
    description: 'description',
    applyUrl: 'applyUrl',
    category: 'category',
    published: 'published',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    postedById: 'postedById'
  };

  export type JobScalarFieldEnum = (typeof JobScalarFieldEnum)[keyof typeof JobScalarFieldEnum]


  export const DeveloperScalarFieldEnum: {
    id: 'id',
    tid: 'tid',
    fullName: 'fullName',
    email: 'email',
    role: 'role',
    skills: 'skills',
    githubUrl: 'githubUrl',
    country: 'country',
    createdAt: 'createdAt'
  };

  export type DeveloperScalarFieldEnum = (typeof DeveloperScalarFieldEnum)[keyof typeof DeveloperScalarFieldEnum]


  export const ServiceScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    name: 'name',
    line: 'line',
    audience: 'audience',
    about: 'about',
    delivers: 'delivers',
    proof: 'proof',
    art: 'art',
    status: 'status',
    position: 'position',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ServiceScalarFieldEnum = (typeof ServiceScalarFieldEnum)[keyof typeof ServiceScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    name: 'name',
    title: 'title',
    kind: 'kind',
    line: 'line',
    about: 'about',
    features: 'features',
    facts: 'facts',
    url: 'url',
    linkText: 'linkText',
    icon: 'icon',
    pictures: 'pictures',
    shape: 'shape',
    featured: 'featured',
    status: 'status',
    position: 'position',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const EnquiryScalarFieldEnum: {
    id: 'id',
    name: 'name',
    contact: 'contact',
    service: 'service',
    message: 'message',
    budget: 'budget',
    status: 'status',
    note: 'note',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type EnquiryScalarFieldEnum = (typeof EnquiryScalarFieldEnum)[keyof typeof EnquiryScalarFieldEnum]


  export const WriterSettingsScalarFieldEnum: {
    id: 'id',
    enabled: 'enabled',
    enabledAt: 'enabledAt',
    timeZone: 'timeZone',
    sessionHours: 'sessionHours',
    mainModel: 'mainModel',
    backupModels: 'backupModels',
    searchEnabled: 'searchEnabled',
    humanizerGuide: 'humanizerGuide',
    maxWaitingDrafts: 'maxWaitingDrafts',
    updatedAt: 'updatedAt'
  };

  export type WriterSettingsScalarFieldEnum = (typeof WriterSettingsScalarFieldEnum)[keyof typeof WriterSettingsScalarFieldEnum]


  export const WriterKeyScalarFieldEnum: {
    id: 'id',
    label: 'label',
    encrypted: 'encrypted',
    last4: 'last4',
    position: 'position',
    status: 'status',
    statusAt: 'statusAt',
    createdAt: 'createdAt'
  };

  export type WriterKeyScalarFieldEnum = (typeof WriterKeyScalarFieldEnum)[keyof typeof WriterKeyScalarFieldEnum]


  export const WriterTopicScalarFieldEnum: {
    id: 'id',
    name: 'name',
    postCategory: 'postCategory',
    enabled: 'enabled',
    searchSites: 'searchSites',
    position: 'position'
  };

  export type WriterTopicScalarFieldEnum = (typeof WriterTopicScalarFieldEnum)[keyof typeof WriterTopicScalarFieldEnum]


  export const WriterSourceScalarFieldEnum: {
    id: 'id',
    topicId: 'topicId',
    name: 'name',
    feedUrl: 'feedUrl',
    enabled: 'enabled',
    lastOkAt: 'lastOkAt',
    lastError: 'lastError',
    failures: 'failures'
  };

  export type WriterSourceScalarFieldEnum = (typeof WriterSourceScalarFieldEnum)[keyof typeof WriterSourceScalarFieldEnum]


  export const WriterHeadlineScalarFieldEnum: {
    id: 'id',
    sourceId: 'sourceId',
    url: 'url',
    title: 'title',
    summary: 'summary',
    fullText: 'fullText',
    publishedAt: 'publishedAt',
    collectedAt: 'collectedAt'
  };

  export type WriterHeadlineScalarFieldEnum = (typeof WriterHeadlineScalarFieldEnum)[keyof typeof WriterHeadlineScalarFieldEnum]


  export const WriterRunScalarFieldEnum: {
    id: 'id',
    slot: 'slot',
    trigger: 'trigger',
    status: 'status',
    step: 'step',
    state: 'state',
    attempts: 'attempts',
    requests: 'requests',
    costUsd: 'costUsd',
    modelsUsed: 'modelsUsed',
    topicId: 'topicId',
    topicName: 'topicName',
    storyTitle: 'storyTitle',
    storyAt: 'storyAt',
    voice: 'voice',
    sources: 'sources',
    warnings: 'warnings',
    note: 'note',
    lockedUntil: 'lockedUntil',
    startedAt: 'startedAt',
    finishedAt: 'finishedAt',
    postId: 'postId',
    firstPublishedAt: 'firstPublishedAt'
  };

  export type WriterRunScalarFieldEnum = (typeof WriterRunScalarFieldEnum)[keyof typeof WriterRunScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    posts?: PostListRelationFilter
    jobs?: JobListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    posts?: PostOrderByRelationAggregateInput
    jobs?: JobOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    posts?: PostListRelationFilter
    jobs?: JobListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type PostWhereInput = {
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    id?: StringFilter<"Post"> | string
    title?: StringFilter<"Post"> | string
    slug?: StringFilter<"Post"> | string
    content?: StringFilter<"Post"> | string
    excerpt?: StringNullableFilter<"Post"> | string | null
    coverImage?: StringNullableFilter<"Post"> | string | null
    category?: StringNullableFilter<"Post"> | string | null
    published?: BoolFilter<"Post"> | boolean
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    authorId?: StringFilter<"Post"> | string
    views?: IntFilter<"Post"> | number
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
    comments?: CommentListRelationFilter
    writerRun?: XOR<WriterRunNullableScalarRelationFilter, WriterRunWhereInput> | null
    days?: PostDayListRelationFilter
  }

  export type PostOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    content?: SortOrder
    excerpt?: SortOrderInput | SortOrder
    coverImage?: SortOrderInput | SortOrder
    category?: SortOrderInput | SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    views?: SortOrder
    author?: UserOrderByWithRelationInput
    comments?: CommentOrderByRelationAggregateInput
    writerRun?: WriterRunOrderByWithRelationInput
    days?: PostDayOrderByRelationAggregateInput
  }

  export type PostWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    title?: StringFilter<"Post"> | string
    content?: StringFilter<"Post"> | string
    excerpt?: StringNullableFilter<"Post"> | string | null
    coverImage?: StringNullableFilter<"Post"> | string | null
    category?: StringNullableFilter<"Post"> | string | null
    published?: BoolFilter<"Post"> | boolean
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    authorId?: StringFilter<"Post"> | string
    views?: IntFilter<"Post"> | number
    author?: XOR<UserScalarRelationFilter, UserWhereInput>
    comments?: CommentListRelationFilter
    writerRun?: XOR<WriterRunNullableScalarRelationFilter, WriterRunWhereInput> | null
    days?: PostDayListRelationFilter
  }, "id" | "slug">

  export type PostOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    content?: SortOrder
    excerpt?: SortOrderInput | SortOrder
    coverImage?: SortOrderInput | SortOrder
    category?: SortOrderInput | SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    views?: SortOrder
    _count?: PostCountOrderByAggregateInput
    _avg?: PostAvgOrderByAggregateInput
    _max?: PostMaxOrderByAggregateInput
    _min?: PostMinOrderByAggregateInput
    _sum?: PostSumOrderByAggregateInput
  }

  export type PostScalarWhereWithAggregatesInput = {
    AND?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    OR?: PostScalarWhereWithAggregatesInput[]
    NOT?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Post"> | string
    title?: StringWithAggregatesFilter<"Post"> | string
    slug?: StringWithAggregatesFilter<"Post"> | string
    content?: StringWithAggregatesFilter<"Post"> | string
    excerpt?: StringNullableWithAggregatesFilter<"Post"> | string | null
    coverImage?: StringNullableWithAggregatesFilter<"Post"> | string | null
    category?: StringNullableWithAggregatesFilter<"Post"> | string | null
    published?: BoolWithAggregatesFilter<"Post"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    authorId?: StringWithAggregatesFilter<"Post"> | string
    views?: IntWithAggregatesFilter<"Post"> | number
  }

  export type PostDayWhereInput = {
    AND?: PostDayWhereInput | PostDayWhereInput[]
    OR?: PostDayWhereInput[]
    NOT?: PostDayWhereInput | PostDayWhereInput[]
    postId?: StringFilter<"PostDay"> | string
    day?: DateTimeFilter<"PostDay"> | Date | string
    views?: IntFilter<"PostDay"> | number
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }

  export type PostDayOrderByWithRelationInput = {
    postId?: SortOrder
    day?: SortOrder
    views?: SortOrder
    post?: PostOrderByWithRelationInput
  }

  export type PostDayWhereUniqueInput = Prisma.AtLeast<{
    postId_day?: PostDayPostIdDayCompoundUniqueInput
    AND?: PostDayWhereInput | PostDayWhereInput[]
    OR?: PostDayWhereInput[]
    NOT?: PostDayWhereInput | PostDayWhereInput[]
    postId?: StringFilter<"PostDay"> | string
    day?: DateTimeFilter<"PostDay"> | Date | string
    views?: IntFilter<"PostDay"> | number
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }, "postId_day">

  export type PostDayOrderByWithAggregationInput = {
    postId?: SortOrder
    day?: SortOrder
    views?: SortOrder
    _count?: PostDayCountOrderByAggregateInput
    _avg?: PostDayAvgOrderByAggregateInput
    _max?: PostDayMaxOrderByAggregateInput
    _min?: PostDayMinOrderByAggregateInput
    _sum?: PostDaySumOrderByAggregateInput
  }

  export type PostDayScalarWhereWithAggregatesInput = {
    AND?: PostDayScalarWhereWithAggregatesInput | PostDayScalarWhereWithAggregatesInput[]
    OR?: PostDayScalarWhereWithAggregatesInput[]
    NOT?: PostDayScalarWhereWithAggregatesInput | PostDayScalarWhereWithAggregatesInput[]
    postId?: StringWithAggregatesFilter<"PostDay"> | string
    day?: DateTimeWithAggregatesFilter<"PostDay"> | Date | string
    views?: IntWithAggregatesFilter<"PostDay"> | number
  }

  export type CommentWhereInput = {
    AND?: CommentWhereInput | CommentWhereInput[]
    OR?: CommentWhereInput[]
    NOT?: CommentWhereInput | CommentWhereInput[]
    id?: StringFilter<"Comment"> | string
    content?: StringFilter<"Comment"> | string
    name?: StringNullableFilter<"Comment"> | string | null
    email?: StringNullableFilter<"Comment"> | string | null
    isHidden?: BoolFilter<"Comment"> | boolean
    createdAt?: DateTimeFilter<"Comment"> | Date | string
    postId?: StringFilter<"Comment"> | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }

  export type CommentOrderByWithRelationInput = {
    id?: SortOrder
    content?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    isHidden?: SortOrder
    createdAt?: SortOrder
    postId?: SortOrder
    post?: PostOrderByWithRelationInput
  }

  export type CommentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommentWhereInput | CommentWhereInput[]
    OR?: CommentWhereInput[]
    NOT?: CommentWhereInput | CommentWhereInput[]
    content?: StringFilter<"Comment"> | string
    name?: StringNullableFilter<"Comment"> | string | null
    email?: StringNullableFilter<"Comment"> | string | null
    isHidden?: BoolFilter<"Comment"> | boolean
    createdAt?: DateTimeFilter<"Comment"> | Date | string
    postId?: StringFilter<"Comment"> | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }, "id">

  export type CommentOrderByWithAggregationInput = {
    id?: SortOrder
    content?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    isHidden?: SortOrder
    createdAt?: SortOrder
    postId?: SortOrder
    _count?: CommentCountOrderByAggregateInput
    _max?: CommentMaxOrderByAggregateInput
    _min?: CommentMinOrderByAggregateInput
  }

  export type CommentScalarWhereWithAggregatesInput = {
    AND?: CommentScalarWhereWithAggregatesInput | CommentScalarWhereWithAggregatesInput[]
    OR?: CommentScalarWhereWithAggregatesInput[]
    NOT?: CommentScalarWhereWithAggregatesInput | CommentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Comment"> | string
    content?: StringWithAggregatesFilter<"Comment"> | string
    name?: StringNullableWithAggregatesFilter<"Comment"> | string | null
    email?: StringNullableWithAggregatesFilter<"Comment"> | string | null
    isHidden?: BoolWithAggregatesFilter<"Comment"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Comment"> | Date | string
    postId?: StringWithAggregatesFilter<"Comment"> | string
  }

  export type JobWhereInput = {
    AND?: JobWhereInput | JobWhereInput[]
    OR?: JobWhereInput[]
    NOT?: JobWhereInput | JobWhereInput[]
    id?: StringFilter<"Job"> | string
    title?: StringFilter<"Job"> | string
    slug?: StringFilter<"Job"> | string
    company?: StringFilter<"Job"> | string
    location?: StringFilter<"Job"> | string
    type?: StringFilter<"Job"> | string
    salary?: StringNullableFilter<"Job"> | string | null
    description?: StringFilter<"Job"> | string
    applyUrl?: StringFilter<"Job"> | string
    category?: StringNullableFilter<"Job"> | string | null
    published?: BoolFilter<"Job"> | boolean
    createdAt?: DateTimeFilter<"Job"> | Date | string
    updatedAt?: DateTimeFilter<"Job"> | Date | string
    postedById?: StringFilter<"Job"> | string
    postedBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type JobOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    company?: SortOrder
    location?: SortOrder
    type?: SortOrder
    salary?: SortOrderInput | SortOrder
    description?: SortOrder
    applyUrl?: SortOrder
    category?: SortOrderInput | SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    postedById?: SortOrder
    postedBy?: UserOrderByWithRelationInput
  }

  export type JobWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: JobWhereInput | JobWhereInput[]
    OR?: JobWhereInput[]
    NOT?: JobWhereInput | JobWhereInput[]
    title?: StringFilter<"Job"> | string
    company?: StringFilter<"Job"> | string
    location?: StringFilter<"Job"> | string
    type?: StringFilter<"Job"> | string
    salary?: StringNullableFilter<"Job"> | string | null
    description?: StringFilter<"Job"> | string
    applyUrl?: StringFilter<"Job"> | string
    category?: StringNullableFilter<"Job"> | string | null
    published?: BoolFilter<"Job"> | boolean
    createdAt?: DateTimeFilter<"Job"> | Date | string
    updatedAt?: DateTimeFilter<"Job"> | Date | string
    postedById?: StringFilter<"Job"> | string
    postedBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "slug">

  export type JobOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    company?: SortOrder
    location?: SortOrder
    type?: SortOrder
    salary?: SortOrderInput | SortOrder
    description?: SortOrder
    applyUrl?: SortOrder
    category?: SortOrderInput | SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    postedById?: SortOrder
    _count?: JobCountOrderByAggregateInput
    _max?: JobMaxOrderByAggregateInput
    _min?: JobMinOrderByAggregateInput
  }

  export type JobScalarWhereWithAggregatesInput = {
    AND?: JobScalarWhereWithAggregatesInput | JobScalarWhereWithAggregatesInput[]
    OR?: JobScalarWhereWithAggregatesInput[]
    NOT?: JobScalarWhereWithAggregatesInput | JobScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Job"> | string
    title?: StringWithAggregatesFilter<"Job"> | string
    slug?: StringWithAggregatesFilter<"Job"> | string
    company?: StringWithAggregatesFilter<"Job"> | string
    location?: StringWithAggregatesFilter<"Job"> | string
    type?: StringWithAggregatesFilter<"Job"> | string
    salary?: StringNullableWithAggregatesFilter<"Job"> | string | null
    description?: StringWithAggregatesFilter<"Job"> | string
    applyUrl?: StringWithAggregatesFilter<"Job"> | string
    category?: StringNullableWithAggregatesFilter<"Job"> | string | null
    published?: BoolWithAggregatesFilter<"Job"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Job"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Job"> | Date | string
    postedById?: StringWithAggregatesFilter<"Job"> | string
  }

  export type DeveloperWhereInput = {
    AND?: DeveloperWhereInput | DeveloperWhereInput[]
    OR?: DeveloperWhereInput[]
    NOT?: DeveloperWhereInput | DeveloperWhereInput[]
    id?: StringFilter<"Developer"> | string
    tid?: StringFilter<"Developer"> | string
    fullName?: StringFilter<"Developer"> | string
    email?: StringFilter<"Developer"> | string
    role?: StringFilter<"Developer"> | string
    skills?: StringNullableListFilter<"Developer">
    githubUrl?: StringNullableFilter<"Developer"> | string | null
    country?: StringNullableFilter<"Developer"> | string | null
    createdAt?: DateTimeFilter<"Developer"> | Date | string
  }

  export type DeveloperOrderByWithRelationInput = {
    id?: SortOrder
    tid?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    role?: SortOrder
    skills?: SortOrder
    githubUrl?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type DeveloperWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tid?: string
    email?: string
    AND?: DeveloperWhereInput | DeveloperWhereInput[]
    OR?: DeveloperWhereInput[]
    NOT?: DeveloperWhereInput | DeveloperWhereInput[]
    fullName?: StringFilter<"Developer"> | string
    role?: StringFilter<"Developer"> | string
    skills?: StringNullableListFilter<"Developer">
    githubUrl?: StringNullableFilter<"Developer"> | string | null
    country?: StringNullableFilter<"Developer"> | string | null
    createdAt?: DateTimeFilter<"Developer"> | Date | string
  }, "id" | "tid" | "email">

  export type DeveloperOrderByWithAggregationInput = {
    id?: SortOrder
    tid?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    role?: SortOrder
    skills?: SortOrder
    githubUrl?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: DeveloperCountOrderByAggregateInput
    _max?: DeveloperMaxOrderByAggregateInput
    _min?: DeveloperMinOrderByAggregateInput
  }

  export type DeveloperScalarWhereWithAggregatesInput = {
    AND?: DeveloperScalarWhereWithAggregatesInput | DeveloperScalarWhereWithAggregatesInput[]
    OR?: DeveloperScalarWhereWithAggregatesInput[]
    NOT?: DeveloperScalarWhereWithAggregatesInput | DeveloperScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Developer"> | string
    tid?: StringWithAggregatesFilter<"Developer"> | string
    fullName?: StringWithAggregatesFilter<"Developer"> | string
    email?: StringWithAggregatesFilter<"Developer"> | string
    role?: StringWithAggregatesFilter<"Developer"> | string
    skills?: StringNullableListFilter<"Developer">
    githubUrl?: StringNullableWithAggregatesFilter<"Developer"> | string | null
    country?: StringNullableWithAggregatesFilter<"Developer"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Developer"> | Date | string
  }

  export type ServiceWhereInput = {
    AND?: ServiceWhereInput | ServiceWhereInput[]
    OR?: ServiceWhereInput[]
    NOT?: ServiceWhereInput | ServiceWhereInput[]
    id?: StringFilter<"Service"> | string
    slug?: StringFilter<"Service"> | string
    name?: StringFilter<"Service"> | string
    line?: StringFilter<"Service"> | string
    audience?: StringFilter<"Service"> | string
    about?: StringFilter<"Service"> | string
    delivers?: StringFilter<"Service"> | string
    proof?: StringFilter<"Service"> | string
    art?: StringFilter<"Service"> | string
    status?: StringFilter<"Service"> | string
    position?: IntFilter<"Service"> | number
    createdAt?: DateTimeFilter<"Service"> | Date | string
    updatedAt?: DateTimeFilter<"Service"> | Date | string
  }

  export type ServiceOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    line?: SortOrder
    audience?: SortOrder
    about?: SortOrder
    delivers?: SortOrder
    proof?: SortOrder
    art?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ServiceWhereInput | ServiceWhereInput[]
    OR?: ServiceWhereInput[]
    NOT?: ServiceWhereInput | ServiceWhereInput[]
    name?: StringFilter<"Service"> | string
    line?: StringFilter<"Service"> | string
    audience?: StringFilter<"Service"> | string
    about?: StringFilter<"Service"> | string
    delivers?: StringFilter<"Service"> | string
    proof?: StringFilter<"Service"> | string
    art?: StringFilter<"Service"> | string
    status?: StringFilter<"Service"> | string
    position?: IntFilter<"Service"> | number
    createdAt?: DateTimeFilter<"Service"> | Date | string
    updatedAt?: DateTimeFilter<"Service"> | Date | string
  }, "id" | "slug">

  export type ServiceOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    line?: SortOrder
    audience?: SortOrder
    about?: SortOrder
    delivers?: SortOrder
    proof?: SortOrder
    art?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ServiceCountOrderByAggregateInput
    _avg?: ServiceAvgOrderByAggregateInput
    _max?: ServiceMaxOrderByAggregateInput
    _min?: ServiceMinOrderByAggregateInput
    _sum?: ServiceSumOrderByAggregateInput
  }

  export type ServiceScalarWhereWithAggregatesInput = {
    AND?: ServiceScalarWhereWithAggregatesInput | ServiceScalarWhereWithAggregatesInput[]
    OR?: ServiceScalarWhereWithAggregatesInput[]
    NOT?: ServiceScalarWhereWithAggregatesInput | ServiceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Service"> | string
    slug?: StringWithAggregatesFilter<"Service"> | string
    name?: StringWithAggregatesFilter<"Service"> | string
    line?: StringWithAggregatesFilter<"Service"> | string
    audience?: StringWithAggregatesFilter<"Service"> | string
    about?: StringWithAggregatesFilter<"Service"> | string
    delivers?: StringWithAggregatesFilter<"Service"> | string
    proof?: StringWithAggregatesFilter<"Service"> | string
    art?: StringWithAggregatesFilter<"Service"> | string
    status?: StringWithAggregatesFilter<"Service"> | string
    position?: IntWithAggregatesFilter<"Service"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Service"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Service"> | Date | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: StringFilter<"Product"> | string
    slug?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    title?: StringFilter<"Product"> | string
    kind?: StringFilter<"Product"> | string
    line?: StringFilter<"Product"> | string
    about?: StringFilter<"Product"> | string
    features?: StringFilter<"Product"> | string
    facts?: StringFilter<"Product"> | string
    url?: StringFilter<"Product"> | string
    linkText?: StringFilter<"Product"> | string
    icon?: StringFilter<"Product"> | string
    pictures?: StringNullableListFilter<"Product">
    shape?: StringFilter<"Product"> | string
    featured?: BoolFilter<"Product"> | boolean
    status?: StringFilter<"Product"> | string
    position?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    title?: SortOrder
    kind?: SortOrder
    line?: SortOrder
    about?: SortOrder
    features?: SortOrder
    facts?: SortOrder
    url?: SortOrder
    linkText?: SortOrder
    icon?: SortOrder
    pictures?: SortOrder
    shape?: SortOrder
    featured?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    title?: StringFilter<"Product"> | string
    kind?: StringFilter<"Product"> | string
    line?: StringFilter<"Product"> | string
    about?: StringFilter<"Product"> | string
    features?: StringFilter<"Product"> | string
    facts?: StringFilter<"Product"> | string
    url?: StringFilter<"Product"> | string
    linkText?: StringFilter<"Product"> | string
    icon?: StringFilter<"Product"> | string
    pictures?: StringNullableListFilter<"Product">
    shape?: StringFilter<"Product"> | string
    featured?: BoolFilter<"Product"> | boolean
    status?: StringFilter<"Product"> | string
    position?: IntFilter<"Product"> | number
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
  }, "id" | "slug">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    title?: SortOrder
    kind?: SortOrder
    line?: SortOrder
    about?: SortOrder
    features?: SortOrder
    facts?: SortOrder
    url?: SortOrder
    linkText?: SortOrder
    icon?: SortOrder
    pictures?: SortOrder
    shape?: SortOrder
    featured?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Product"> | string
    slug?: StringWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    title?: StringWithAggregatesFilter<"Product"> | string
    kind?: StringWithAggregatesFilter<"Product"> | string
    line?: StringWithAggregatesFilter<"Product"> | string
    about?: StringWithAggregatesFilter<"Product"> | string
    features?: StringWithAggregatesFilter<"Product"> | string
    facts?: StringWithAggregatesFilter<"Product"> | string
    url?: StringWithAggregatesFilter<"Product"> | string
    linkText?: StringWithAggregatesFilter<"Product"> | string
    icon?: StringWithAggregatesFilter<"Product"> | string
    pictures?: StringNullableListFilter<"Product">
    shape?: StringWithAggregatesFilter<"Product"> | string
    featured?: BoolWithAggregatesFilter<"Product"> | boolean
    status?: StringWithAggregatesFilter<"Product"> | string
    position?: IntWithAggregatesFilter<"Product"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
  }

  export type EnquiryWhereInput = {
    AND?: EnquiryWhereInput | EnquiryWhereInput[]
    OR?: EnquiryWhereInput[]
    NOT?: EnquiryWhereInput | EnquiryWhereInput[]
    id?: StringFilter<"Enquiry"> | string
    name?: StringFilter<"Enquiry"> | string
    contact?: StringFilter<"Enquiry"> | string
    service?: StringFilter<"Enquiry"> | string
    message?: StringFilter<"Enquiry"> | string
    budget?: StringFilter<"Enquiry"> | string
    status?: StringFilter<"Enquiry"> | string
    note?: StringFilter<"Enquiry"> | string
    createdAt?: DateTimeFilter<"Enquiry"> | Date | string
    updatedAt?: DateTimeFilter<"Enquiry"> | Date | string
  }

  export type EnquiryOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    service?: SortOrder
    message?: SortOrder
    budget?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnquiryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EnquiryWhereInput | EnquiryWhereInput[]
    OR?: EnquiryWhereInput[]
    NOT?: EnquiryWhereInput | EnquiryWhereInput[]
    name?: StringFilter<"Enquiry"> | string
    contact?: StringFilter<"Enquiry"> | string
    service?: StringFilter<"Enquiry"> | string
    message?: StringFilter<"Enquiry"> | string
    budget?: StringFilter<"Enquiry"> | string
    status?: StringFilter<"Enquiry"> | string
    note?: StringFilter<"Enquiry"> | string
    createdAt?: DateTimeFilter<"Enquiry"> | Date | string
    updatedAt?: DateTimeFilter<"Enquiry"> | Date | string
  }, "id">

  export type EnquiryOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    service?: SortOrder
    message?: SortOrder
    budget?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: EnquiryCountOrderByAggregateInput
    _max?: EnquiryMaxOrderByAggregateInput
    _min?: EnquiryMinOrderByAggregateInput
  }

  export type EnquiryScalarWhereWithAggregatesInput = {
    AND?: EnquiryScalarWhereWithAggregatesInput | EnquiryScalarWhereWithAggregatesInput[]
    OR?: EnquiryScalarWhereWithAggregatesInput[]
    NOT?: EnquiryScalarWhereWithAggregatesInput | EnquiryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Enquiry"> | string
    name?: StringWithAggregatesFilter<"Enquiry"> | string
    contact?: StringWithAggregatesFilter<"Enquiry"> | string
    service?: StringWithAggregatesFilter<"Enquiry"> | string
    message?: StringWithAggregatesFilter<"Enquiry"> | string
    budget?: StringWithAggregatesFilter<"Enquiry"> | string
    status?: StringWithAggregatesFilter<"Enquiry"> | string
    note?: StringWithAggregatesFilter<"Enquiry"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Enquiry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Enquiry"> | Date | string
  }

  export type WriterSettingsWhereInput = {
    AND?: WriterSettingsWhereInput | WriterSettingsWhereInput[]
    OR?: WriterSettingsWhereInput[]
    NOT?: WriterSettingsWhereInput | WriterSettingsWhereInput[]
    id?: StringFilter<"WriterSettings"> | string
    enabled?: BoolFilter<"WriterSettings"> | boolean
    enabledAt?: DateTimeNullableFilter<"WriterSettings"> | Date | string | null
    timeZone?: StringFilter<"WriterSettings"> | string
    sessionHours?: IntNullableListFilter<"WriterSettings">
    mainModel?: StringNullableFilter<"WriterSettings"> | string | null
    backupModels?: StringNullableListFilter<"WriterSettings">
    searchEnabled?: BoolFilter<"WriterSettings"> | boolean
    humanizerGuide?: StringNullableFilter<"WriterSettings"> | string | null
    maxWaitingDrafts?: IntFilter<"WriterSettings"> | number
    updatedAt?: DateTimeFilter<"WriterSettings"> | Date | string
  }

  export type WriterSettingsOrderByWithRelationInput = {
    id?: SortOrder
    enabled?: SortOrder
    enabledAt?: SortOrderInput | SortOrder
    timeZone?: SortOrder
    sessionHours?: SortOrder
    mainModel?: SortOrderInput | SortOrder
    backupModels?: SortOrder
    searchEnabled?: SortOrder
    humanizerGuide?: SortOrderInput | SortOrder
    maxWaitingDrafts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WriterSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WriterSettingsWhereInput | WriterSettingsWhereInput[]
    OR?: WriterSettingsWhereInput[]
    NOT?: WriterSettingsWhereInput | WriterSettingsWhereInput[]
    enabled?: BoolFilter<"WriterSettings"> | boolean
    enabledAt?: DateTimeNullableFilter<"WriterSettings"> | Date | string | null
    timeZone?: StringFilter<"WriterSettings"> | string
    sessionHours?: IntNullableListFilter<"WriterSettings">
    mainModel?: StringNullableFilter<"WriterSettings"> | string | null
    backupModels?: StringNullableListFilter<"WriterSettings">
    searchEnabled?: BoolFilter<"WriterSettings"> | boolean
    humanizerGuide?: StringNullableFilter<"WriterSettings"> | string | null
    maxWaitingDrafts?: IntFilter<"WriterSettings"> | number
    updatedAt?: DateTimeFilter<"WriterSettings"> | Date | string
  }, "id">

  export type WriterSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    enabled?: SortOrder
    enabledAt?: SortOrderInput | SortOrder
    timeZone?: SortOrder
    sessionHours?: SortOrder
    mainModel?: SortOrderInput | SortOrder
    backupModels?: SortOrder
    searchEnabled?: SortOrder
    humanizerGuide?: SortOrderInput | SortOrder
    maxWaitingDrafts?: SortOrder
    updatedAt?: SortOrder
    _count?: WriterSettingsCountOrderByAggregateInput
    _avg?: WriterSettingsAvgOrderByAggregateInput
    _max?: WriterSettingsMaxOrderByAggregateInput
    _min?: WriterSettingsMinOrderByAggregateInput
    _sum?: WriterSettingsSumOrderByAggregateInput
  }

  export type WriterSettingsScalarWhereWithAggregatesInput = {
    AND?: WriterSettingsScalarWhereWithAggregatesInput | WriterSettingsScalarWhereWithAggregatesInput[]
    OR?: WriterSettingsScalarWhereWithAggregatesInput[]
    NOT?: WriterSettingsScalarWhereWithAggregatesInput | WriterSettingsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterSettings"> | string
    enabled?: BoolWithAggregatesFilter<"WriterSettings"> | boolean
    enabledAt?: DateTimeNullableWithAggregatesFilter<"WriterSettings"> | Date | string | null
    timeZone?: StringWithAggregatesFilter<"WriterSettings"> | string
    sessionHours?: IntNullableListFilter<"WriterSettings">
    mainModel?: StringNullableWithAggregatesFilter<"WriterSettings"> | string | null
    backupModels?: StringNullableListFilter<"WriterSettings">
    searchEnabled?: BoolWithAggregatesFilter<"WriterSettings"> | boolean
    humanizerGuide?: StringNullableWithAggregatesFilter<"WriterSettings"> | string | null
    maxWaitingDrafts?: IntWithAggregatesFilter<"WriterSettings"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"WriterSettings"> | Date | string
  }

  export type WriterKeyWhereInput = {
    AND?: WriterKeyWhereInput | WriterKeyWhereInput[]
    OR?: WriterKeyWhereInput[]
    NOT?: WriterKeyWhereInput | WriterKeyWhereInput[]
    id?: StringFilter<"WriterKey"> | string
    label?: StringFilter<"WriterKey"> | string
    encrypted?: StringFilter<"WriterKey"> | string
    last4?: StringFilter<"WriterKey"> | string
    position?: IntFilter<"WriterKey"> | number
    status?: StringFilter<"WriterKey"> | string
    statusAt?: DateTimeNullableFilter<"WriterKey"> | Date | string | null
    createdAt?: DateTimeFilter<"WriterKey"> | Date | string
  }

  export type WriterKeyOrderByWithRelationInput = {
    id?: SortOrder
    label?: SortOrder
    encrypted?: SortOrder
    last4?: SortOrder
    position?: SortOrder
    status?: SortOrder
    statusAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type WriterKeyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WriterKeyWhereInput | WriterKeyWhereInput[]
    OR?: WriterKeyWhereInput[]
    NOT?: WriterKeyWhereInput | WriterKeyWhereInput[]
    label?: StringFilter<"WriterKey"> | string
    encrypted?: StringFilter<"WriterKey"> | string
    last4?: StringFilter<"WriterKey"> | string
    position?: IntFilter<"WriterKey"> | number
    status?: StringFilter<"WriterKey"> | string
    statusAt?: DateTimeNullableFilter<"WriterKey"> | Date | string | null
    createdAt?: DateTimeFilter<"WriterKey"> | Date | string
  }, "id">

  export type WriterKeyOrderByWithAggregationInput = {
    id?: SortOrder
    label?: SortOrder
    encrypted?: SortOrder
    last4?: SortOrder
    position?: SortOrder
    status?: SortOrder
    statusAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WriterKeyCountOrderByAggregateInput
    _avg?: WriterKeyAvgOrderByAggregateInput
    _max?: WriterKeyMaxOrderByAggregateInput
    _min?: WriterKeyMinOrderByAggregateInput
    _sum?: WriterKeySumOrderByAggregateInput
  }

  export type WriterKeyScalarWhereWithAggregatesInput = {
    AND?: WriterKeyScalarWhereWithAggregatesInput | WriterKeyScalarWhereWithAggregatesInput[]
    OR?: WriterKeyScalarWhereWithAggregatesInput[]
    NOT?: WriterKeyScalarWhereWithAggregatesInput | WriterKeyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterKey"> | string
    label?: StringWithAggregatesFilter<"WriterKey"> | string
    encrypted?: StringWithAggregatesFilter<"WriterKey"> | string
    last4?: StringWithAggregatesFilter<"WriterKey"> | string
    position?: IntWithAggregatesFilter<"WriterKey"> | number
    status?: StringWithAggregatesFilter<"WriterKey"> | string
    statusAt?: DateTimeNullableWithAggregatesFilter<"WriterKey"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WriterKey"> | Date | string
  }

  export type WriterTopicWhereInput = {
    AND?: WriterTopicWhereInput | WriterTopicWhereInput[]
    OR?: WriterTopicWhereInput[]
    NOT?: WriterTopicWhereInput | WriterTopicWhereInput[]
    id?: StringFilter<"WriterTopic"> | string
    name?: StringFilter<"WriterTopic"> | string
    postCategory?: StringFilter<"WriterTopic"> | string
    enabled?: BoolFilter<"WriterTopic"> | boolean
    searchSites?: StringNullableListFilter<"WriterTopic">
    position?: IntFilter<"WriterTopic"> | number
    sources?: WriterSourceListRelationFilter
  }

  export type WriterTopicOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    postCategory?: SortOrder
    enabled?: SortOrder
    searchSites?: SortOrder
    position?: SortOrder
    sources?: WriterSourceOrderByRelationAggregateInput
  }

  export type WriterTopicWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: WriterTopicWhereInput | WriterTopicWhereInput[]
    OR?: WriterTopicWhereInput[]
    NOT?: WriterTopicWhereInput | WriterTopicWhereInput[]
    postCategory?: StringFilter<"WriterTopic"> | string
    enabled?: BoolFilter<"WriterTopic"> | boolean
    searchSites?: StringNullableListFilter<"WriterTopic">
    position?: IntFilter<"WriterTopic"> | number
    sources?: WriterSourceListRelationFilter
  }, "id" | "name">

  export type WriterTopicOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    postCategory?: SortOrder
    enabled?: SortOrder
    searchSites?: SortOrder
    position?: SortOrder
    _count?: WriterTopicCountOrderByAggregateInput
    _avg?: WriterTopicAvgOrderByAggregateInput
    _max?: WriterTopicMaxOrderByAggregateInput
    _min?: WriterTopicMinOrderByAggregateInput
    _sum?: WriterTopicSumOrderByAggregateInput
  }

  export type WriterTopicScalarWhereWithAggregatesInput = {
    AND?: WriterTopicScalarWhereWithAggregatesInput | WriterTopicScalarWhereWithAggregatesInput[]
    OR?: WriterTopicScalarWhereWithAggregatesInput[]
    NOT?: WriterTopicScalarWhereWithAggregatesInput | WriterTopicScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterTopic"> | string
    name?: StringWithAggregatesFilter<"WriterTopic"> | string
    postCategory?: StringWithAggregatesFilter<"WriterTopic"> | string
    enabled?: BoolWithAggregatesFilter<"WriterTopic"> | boolean
    searchSites?: StringNullableListFilter<"WriterTopic">
    position?: IntWithAggregatesFilter<"WriterTopic"> | number
  }

  export type WriterSourceWhereInput = {
    AND?: WriterSourceWhereInput | WriterSourceWhereInput[]
    OR?: WriterSourceWhereInput[]
    NOT?: WriterSourceWhereInput | WriterSourceWhereInput[]
    id?: StringFilter<"WriterSource"> | string
    topicId?: StringFilter<"WriterSource"> | string
    name?: StringFilter<"WriterSource"> | string
    feedUrl?: StringFilter<"WriterSource"> | string
    enabled?: BoolFilter<"WriterSource"> | boolean
    lastOkAt?: DateTimeNullableFilter<"WriterSource"> | Date | string | null
    lastError?: StringNullableFilter<"WriterSource"> | string | null
    failures?: IntFilter<"WriterSource"> | number
    topic?: XOR<WriterTopicScalarRelationFilter, WriterTopicWhereInput>
    headlines?: WriterHeadlineListRelationFilter
  }

  export type WriterSourceOrderByWithRelationInput = {
    id?: SortOrder
    topicId?: SortOrder
    name?: SortOrder
    feedUrl?: SortOrder
    enabled?: SortOrder
    lastOkAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    failures?: SortOrder
    topic?: WriterTopicOrderByWithRelationInput
    headlines?: WriterHeadlineOrderByRelationAggregateInput
  }

  export type WriterSourceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    feedUrl?: string
    AND?: WriterSourceWhereInput | WriterSourceWhereInput[]
    OR?: WriterSourceWhereInput[]
    NOT?: WriterSourceWhereInput | WriterSourceWhereInput[]
    topicId?: StringFilter<"WriterSource"> | string
    name?: StringFilter<"WriterSource"> | string
    enabled?: BoolFilter<"WriterSource"> | boolean
    lastOkAt?: DateTimeNullableFilter<"WriterSource"> | Date | string | null
    lastError?: StringNullableFilter<"WriterSource"> | string | null
    failures?: IntFilter<"WriterSource"> | number
    topic?: XOR<WriterTopicScalarRelationFilter, WriterTopicWhereInput>
    headlines?: WriterHeadlineListRelationFilter
  }, "id" | "feedUrl">

  export type WriterSourceOrderByWithAggregationInput = {
    id?: SortOrder
    topicId?: SortOrder
    name?: SortOrder
    feedUrl?: SortOrder
    enabled?: SortOrder
    lastOkAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    failures?: SortOrder
    _count?: WriterSourceCountOrderByAggregateInput
    _avg?: WriterSourceAvgOrderByAggregateInput
    _max?: WriterSourceMaxOrderByAggregateInput
    _min?: WriterSourceMinOrderByAggregateInput
    _sum?: WriterSourceSumOrderByAggregateInput
  }

  export type WriterSourceScalarWhereWithAggregatesInput = {
    AND?: WriterSourceScalarWhereWithAggregatesInput | WriterSourceScalarWhereWithAggregatesInput[]
    OR?: WriterSourceScalarWhereWithAggregatesInput[]
    NOT?: WriterSourceScalarWhereWithAggregatesInput | WriterSourceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterSource"> | string
    topicId?: StringWithAggregatesFilter<"WriterSource"> | string
    name?: StringWithAggregatesFilter<"WriterSource"> | string
    feedUrl?: StringWithAggregatesFilter<"WriterSource"> | string
    enabled?: BoolWithAggregatesFilter<"WriterSource"> | boolean
    lastOkAt?: DateTimeNullableWithAggregatesFilter<"WriterSource"> | Date | string | null
    lastError?: StringNullableWithAggregatesFilter<"WriterSource"> | string | null
    failures?: IntWithAggregatesFilter<"WriterSource"> | number
  }

  export type WriterHeadlineWhereInput = {
    AND?: WriterHeadlineWhereInput | WriterHeadlineWhereInput[]
    OR?: WriterHeadlineWhereInput[]
    NOT?: WriterHeadlineWhereInput | WriterHeadlineWhereInput[]
    id?: StringFilter<"WriterHeadline"> | string
    sourceId?: StringFilter<"WriterHeadline"> | string
    url?: StringFilter<"WriterHeadline"> | string
    title?: StringFilter<"WriterHeadline"> | string
    summary?: StringFilter<"WriterHeadline"> | string
    fullText?: StringNullableFilter<"WriterHeadline"> | string | null
    publishedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
    collectedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
    source?: XOR<WriterSourceScalarRelationFilter, WriterSourceWhereInput>
  }

  export type WriterHeadlineOrderByWithRelationInput = {
    id?: SortOrder
    sourceId?: SortOrder
    url?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    fullText?: SortOrderInput | SortOrder
    publishedAt?: SortOrder
    collectedAt?: SortOrder
    source?: WriterSourceOrderByWithRelationInput
  }

  export type WriterHeadlineWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    url?: string
    AND?: WriterHeadlineWhereInput | WriterHeadlineWhereInput[]
    OR?: WriterHeadlineWhereInput[]
    NOT?: WriterHeadlineWhereInput | WriterHeadlineWhereInput[]
    sourceId?: StringFilter<"WriterHeadline"> | string
    title?: StringFilter<"WriterHeadline"> | string
    summary?: StringFilter<"WriterHeadline"> | string
    fullText?: StringNullableFilter<"WriterHeadline"> | string | null
    publishedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
    collectedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
    source?: XOR<WriterSourceScalarRelationFilter, WriterSourceWhereInput>
  }, "id" | "url">

  export type WriterHeadlineOrderByWithAggregationInput = {
    id?: SortOrder
    sourceId?: SortOrder
    url?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    fullText?: SortOrderInput | SortOrder
    publishedAt?: SortOrder
    collectedAt?: SortOrder
    _count?: WriterHeadlineCountOrderByAggregateInput
    _max?: WriterHeadlineMaxOrderByAggregateInput
    _min?: WriterHeadlineMinOrderByAggregateInput
  }

  export type WriterHeadlineScalarWhereWithAggregatesInput = {
    AND?: WriterHeadlineScalarWhereWithAggregatesInput | WriterHeadlineScalarWhereWithAggregatesInput[]
    OR?: WriterHeadlineScalarWhereWithAggregatesInput[]
    NOT?: WriterHeadlineScalarWhereWithAggregatesInput | WriterHeadlineScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterHeadline"> | string
    sourceId?: StringWithAggregatesFilter<"WriterHeadline"> | string
    url?: StringWithAggregatesFilter<"WriterHeadline"> | string
    title?: StringWithAggregatesFilter<"WriterHeadline"> | string
    summary?: StringWithAggregatesFilter<"WriterHeadline"> | string
    fullText?: StringNullableWithAggregatesFilter<"WriterHeadline"> | string | null
    publishedAt?: DateTimeWithAggregatesFilter<"WriterHeadline"> | Date | string
    collectedAt?: DateTimeWithAggregatesFilter<"WriterHeadline"> | Date | string
  }

  export type WriterRunWhereInput = {
    AND?: WriterRunWhereInput | WriterRunWhereInput[]
    OR?: WriterRunWhereInput[]
    NOT?: WriterRunWhereInput | WriterRunWhereInput[]
    id?: StringFilter<"WriterRun"> | string
    slot?: StringFilter<"WriterRun"> | string
    trigger?: StringFilter<"WriterRun"> | string
    status?: StringFilter<"WriterRun"> | string
    step?: StringFilter<"WriterRun"> | string
    state?: JsonFilter<"WriterRun">
    attempts?: IntFilter<"WriterRun"> | number
    requests?: IntFilter<"WriterRun"> | number
    costUsd?: FloatFilter<"WriterRun"> | number
    modelsUsed?: StringNullableListFilter<"WriterRun">
    topicId?: StringNullableFilter<"WriterRun"> | string | null
    topicName?: StringNullableFilter<"WriterRun"> | string | null
    storyTitle?: StringNullableFilter<"WriterRun"> | string | null
    storyAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    voice?: StringNullableFilter<"WriterRun"> | string | null
    sources?: JsonFilter<"WriterRun">
    warnings?: StringNullableListFilter<"WriterRun">
    note?: StringNullableFilter<"WriterRun"> | string | null
    lockedUntil?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    startedAt?: DateTimeFilter<"WriterRun"> | Date | string
    finishedAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    postId?: StringNullableFilter<"WriterRun"> | string | null
    firstPublishedAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    post?: XOR<PostNullableScalarRelationFilter, PostWhereInput> | null
  }

  export type WriterRunOrderByWithRelationInput = {
    id?: SortOrder
    slot?: SortOrder
    trigger?: SortOrder
    status?: SortOrder
    step?: SortOrder
    state?: SortOrder
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
    modelsUsed?: SortOrder
    topicId?: SortOrderInput | SortOrder
    topicName?: SortOrderInput | SortOrder
    storyTitle?: SortOrderInput | SortOrder
    storyAt?: SortOrderInput | SortOrder
    voice?: SortOrderInput | SortOrder
    sources?: SortOrder
    warnings?: SortOrder
    note?: SortOrderInput | SortOrder
    lockedUntil?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
    postId?: SortOrderInput | SortOrder
    firstPublishedAt?: SortOrderInput | SortOrder
    post?: PostOrderByWithRelationInput
  }

  export type WriterRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slot?: string
    postId?: string
    AND?: WriterRunWhereInput | WriterRunWhereInput[]
    OR?: WriterRunWhereInput[]
    NOT?: WriterRunWhereInput | WriterRunWhereInput[]
    trigger?: StringFilter<"WriterRun"> | string
    status?: StringFilter<"WriterRun"> | string
    step?: StringFilter<"WriterRun"> | string
    state?: JsonFilter<"WriterRun">
    attempts?: IntFilter<"WriterRun"> | number
    requests?: IntFilter<"WriterRun"> | number
    costUsd?: FloatFilter<"WriterRun"> | number
    modelsUsed?: StringNullableListFilter<"WriterRun">
    topicId?: StringNullableFilter<"WriterRun"> | string | null
    topicName?: StringNullableFilter<"WriterRun"> | string | null
    storyTitle?: StringNullableFilter<"WriterRun"> | string | null
    storyAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    voice?: StringNullableFilter<"WriterRun"> | string | null
    sources?: JsonFilter<"WriterRun">
    warnings?: StringNullableListFilter<"WriterRun">
    note?: StringNullableFilter<"WriterRun"> | string | null
    lockedUntil?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    startedAt?: DateTimeFilter<"WriterRun"> | Date | string
    finishedAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    firstPublishedAt?: DateTimeNullableFilter<"WriterRun"> | Date | string | null
    post?: XOR<PostNullableScalarRelationFilter, PostWhereInput> | null
  }, "id" | "slot" | "postId">

  export type WriterRunOrderByWithAggregationInput = {
    id?: SortOrder
    slot?: SortOrder
    trigger?: SortOrder
    status?: SortOrder
    step?: SortOrder
    state?: SortOrder
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
    modelsUsed?: SortOrder
    topicId?: SortOrderInput | SortOrder
    topicName?: SortOrderInput | SortOrder
    storyTitle?: SortOrderInput | SortOrder
    storyAt?: SortOrderInput | SortOrder
    voice?: SortOrderInput | SortOrder
    sources?: SortOrder
    warnings?: SortOrder
    note?: SortOrderInput | SortOrder
    lockedUntil?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
    postId?: SortOrderInput | SortOrder
    firstPublishedAt?: SortOrderInput | SortOrder
    _count?: WriterRunCountOrderByAggregateInput
    _avg?: WriterRunAvgOrderByAggregateInput
    _max?: WriterRunMaxOrderByAggregateInput
    _min?: WriterRunMinOrderByAggregateInput
    _sum?: WriterRunSumOrderByAggregateInput
  }

  export type WriterRunScalarWhereWithAggregatesInput = {
    AND?: WriterRunScalarWhereWithAggregatesInput | WriterRunScalarWhereWithAggregatesInput[]
    OR?: WriterRunScalarWhereWithAggregatesInput[]
    NOT?: WriterRunScalarWhereWithAggregatesInput | WriterRunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WriterRun"> | string
    slot?: StringWithAggregatesFilter<"WriterRun"> | string
    trigger?: StringWithAggregatesFilter<"WriterRun"> | string
    status?: StringWithAggregatesFilter<"WriterRun"> | string
    step?: StringWithAggregatesFilter<"WriterRun"> | string
    state?: JsonWithAggregatesFilter<"WriterRun">
    attempts?: IntWithAggregatesFilter<"WriterRun"> | number
    requests?: IntWithAggregatesFilter<"WriterRun"> | number
    costUsd?: FloatWithAggregatesFilter<"WriterRun"> | number
    modelsUsed?: StringNullableListFilter<"WriterRun">
    topicId?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    topicName?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    storyTitle?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    storyAt?: DateTimeNullableWithAggregatesFilter<"WriterRun"> | Date | string | null
    voice?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    sources?: JsonWithAggregatesFilter<"WriterRun">
    warnings?: StringNullableListFilter<"WriterRun">
    note?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    lockedUntil?: DateTimeNullableWithAggregatesFilter<"WriterRun"> | Date | string | null
    startedAt?: DateTimeWithAggregatesFilter<"WriterRun"> | Date | string
    finishedAt?: DateTimeNullableWithAggregatesFilter<"WriterRun"> | Date | string | null
    postId?: StringNullableWithAggregatesFilter<"WriterRun"> | string | null
    firstPublishedAt?: DateTimeNullableWithAggregatesFilter<"WriterRun"> | Date | string | null
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuthorInput
    jobs?: JobCreateNestedManyWithoutPostedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuthorInput
    jobs?: JobUncheckedCreateNestedManyWithoutPostedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuthorNestedInput
    jobs?: JobUpdateManyWithoutPostedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuthorNestedInput
    jobs?: JobUncheckedUpdateManyWithoutPostedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostCreateInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    author: UserCreateNestedOneWithoutPostsInput
    comments?: CommentCreateNestedManyWithoutPostInput
    writerRun?: WriterRunCreateNestedOneWithoutPostInput
    days?: PostDayCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId: string
    views?: number
    comments?: CommentUncheckedCreateNestedManyWithoutPostInput
    writerRun?: WriterRunUncheckedCreateNestedOneWithoutPostInput
    days?: PostDayUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommentUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUpdateOneWithoutPostNestedInput
    days?: PostDayUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    comments?: CommentUncheckedUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUncheckedUpdateOneWithoutPostNestedInput
    days?: PostDayUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostCreateManyInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId: string
    views?: number
  }

  export type PostUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostDayCreateInput = {
    day: Date | string
    views?: number
    post: PostCreateNestedOneWithoutDaysInput
  }

  export type PostDayUncheckedCreateInput = {
    postId: string
    day: Date | string
    views?: number
  }

  export type PostDayUpdateInput = {
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    post?: PostUpdateOneRequiredWithoutDaysNestedInput
  }

  export type PostDayUncheckedUpdateInput = {
    postId?: StringFieldUpdateOperationsInput | string
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostDayCreateManyInput = {
    postId: string
    day: Date | string
    views?: number
  }

  export type PostDayUpdateManyMutationInput = {
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostDayUncheckedUpdateManyInput = {
    postId?: StringFieldUpdateOperationsInput | string
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type CommentCreateInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
    post: PostCreateNestedOneWithoutCommentsInput
  }

  export type CommentUncheckedCreateInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
    postId: string
  }

  export type CommentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutCommentsNestedInput
  }

  export type CommentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    postId?: StringFieldUpdateOperationsInput | string
  }

  export type CommentCreateManyInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
    postId: string
  }

  export type CommentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    postId?: StringFieldUpdateOperationsInput | string
  }

  export type JobCreateInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    postedBy: UserCreateNestedOneWithoutJobsInput
  }

  export type JobUncheckedCreateInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    postedById: string
  }

  export type JobUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    postedBy?: UserUpdateOneRequiredWithoutJobsNestedInput
  }

  export type JobUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    postedById?: StringFieldUpdateOperationsInput | string
  }

  export type JobCreateManyInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    postedById: string
  }

  export type JobUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    postedById?: StringFieldUpdateOperationsInput | string
  }

  export type DeveloperCreateInput = {
    id?: string
    tid: string
    fullName: string
    email: string
    role: string
    skills?: DeveloperCreateskillsInput | string[]
    githubUrl?: string | null
    country?: string | null
    createdAt?: Date | string
  }

  export type DeveloperUncheckedCreateInput = {
    id?: string
    tid: string
    fullName: string
    email: string
    role: string
    skills?: DeveloperCreateskillsInput | string[]
    githubUrl?: string | null
    country?: string | null
    createdAt?: Date | string
  }

  export type DeveloperUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tid?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    skills?: DeveloperUpdateskillsInput | string[]
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeveloperUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tid?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    skills?: DeveloperUpdateskillsInput | string[]
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeveloperCreateManyInput = {
    id?: string
    tid: string
    fullName: string
    email: string
    role: string
    skills?: DeveloperCreateskillsInput | string[]
    githubUrl?: string | null
    country?: string | null
    createdAt?: Date | string
  }

  export type DeveloperUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tid?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    skills?: DeveloperUpdateskillsInput | string[]
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeveloperUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tid?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    skills?: DeveloperUpdateskillsInput | string[]
    githubUrl?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCreateInput = {
    id?: string
    slug: string
    name: string
    line: string
    audience?: string
    about?: string
    delivers?: string
    proof?: string
    art?: string
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUncheckedCreateInput = {
    id?: string
    slug: string
    name: string
    line: string
    audience?: string
    about?: string
    delivers?: string
    proof?: string
    art?: string
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    audience?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    delivers?: StringFieldUpdateOperationsInput | string
    proof?: StringFieldUpdateOperationsInput | string
    art?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    audience?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    delivers?: StringFieldUpdateOperationsInput | string
    proof?: StringFieldUpdateOperationsInput | string
    art?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCreateManyInput = {
    id?: string
    slug: string
    name: string
    line: string
    audience?: string
    about?: string
    delivers?: string
    proof?: string
    art?: string
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    audience?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    delivers?: StringFieldUpdateOperationsInput | string
    proof?: StringFieldUpdateOperationsInput | string
    art?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    audience?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    delivers?: StringFieldUpdateOperationsInput | string
    proof?: StringFieldUpdateOperationsInput | string
    art?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateInput = {
    id?: string
    slug: string
    name: string
    title?: string
    kind?: string
    line?: string
    about?: string
    features?: string
    facts?: string
    url?: string
    linkText?: string
    icon?: string
    pictures?: ProductCreatepicturesInput | string[]
    shape?: string
    featured?: boolean
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    slug: string
    name: string
    title?: string
    kind?: string
    line?: string
    about?: string
    features?: string
    facts?: string
    url?: string
    linkText?: string
    icon?: string
    pictures?: ProductCreatepicturesInput | string[]
    shape?: string
    featured?: boolean
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    features?: StringFieldUpdateOperationsInput | string
    facts?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    linkText?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    pictures?: ProductUpdatepicturesInput | string[]
    shape?: StringFieldUpdateOperationsInput | string
    featured?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    features?: StringFieldUpdateOperationsInput | string
    facts?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    linkText?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    pictures?: ProductUpdatepicturesInput | string[]
    shape?: StringFieldUpdateOperationsInput | string
    featured?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductCreateManyInput = {
    id?: string
    slug: string
    name: string
    title?: string
    kind?: string
    line?: string
    about?: string
    features?: string
    facts?: string
    url?: string
    linkText?: string
    icon?: string
    pictures?: ProductCreatepicturesInput | string[]
    shape?: string
    featured?: boolean
    status?: string
    position?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    features?: StringFieldUpdateOperationsInput | string
    facts?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    linkText?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    pictures?: ProductUpdatepicturesInput | string[]
    shape?: StringFieldUpdateOperationsInput | string
    featured?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    line?: StringFieldUpdateOperationsInput | string
    about?: StringFieldUpdateOperationsInput | string
    features?: StringFieldUpdateOperationsInput | string
    facts?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    linkText?: StringFieldUpdateOperationsInput | string
    icon?: StringFieldUpdateOperationsInput | string
    pictures?: ProductUpdatepicturesInput | string[]
    shape?: StringFieldUpdateOperationsInput | string
    featured?: BoolFieldUpdateOperationsInput | boolean
    status?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EnquiryCreateInput = {
    id?: string
    name: string
    contact: string
    service?: string
    message: string
    budget?: string
    status?: string
    note?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EnquiryUncheckedCreateInput = {
    id?: string
    name: string
    contact: string
    service?: string
    message: string
    budget?: string
    status?: string
    note?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EnquiryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    service?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EnquiryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    service?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EnquiryCreateManyInput = {
    id?: string
    name: string
    contact: string
    service?: string
    message: string
    budget?: string
    status?: string
    note?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EnquiryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    service?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EnquiryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    service?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterSettingsCreateInput = {
    id?: string
    enabled?: boolean
    enabledAt?: Date | string | null
    timeZone?: string
    sessionHours?: WriterSettingsCreatesessionHoursInput | number[]
    mainModel?: string | null
    backupModels?: WriterSettingsCreatebackupModelsInput | string[]
    searchEnabled?: boolean
    humanizerGuide?: string | null
    maxWaitingDrafts?: number
    updatedAt?: Date | string
  }

  export type WriterSettingsUncheckedCreateInput = {
    id?: string
    enabled?: boolean
    enabledAt?: Date | string | null
    timeZone?: string
    sessionHours?: WriterSettingsCreatesessionHoursInput | number[]
    mainModel?: string | null
    backupModels?: WriterSettingsCreatebackupModelsInput | string[]
    searchEnabled?: boolean
    humanizerGuide?: string | null
    maxWaitingDrafts?: number
    updatedAt?: Date | string
  }

  export type WriterSettingsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    enabledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    timeZone?: StringFieldUpdateOperationsInput | string
    sessionHours?: WriterSettingsUpdatesessionHoursInput | number[]
    mainModel?: NullableStringFieldUpdateOperationsInput | string | null
    backupModels?: WriterSettingsUpdatebackupModelsInput | string[]
    searchEnabled?: BoolFieldUpdateOperationsInput | boolean
    humanizerGuide?: NullableStringFieldUpdateOperationsInput | string | null
    maxWaitingDrafts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterSettingsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    enabledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    timeZone?: StringFieldUpdateOperationsInput | string
    sessionHours?: WriterSettingsUpdatesessionHoursInput | number[]
    mainModel?: NullableStringFieldUpdateOperationsInput | string | null
    backupModels?: WriterSettingsUpdatebackupModelsInput | string[]
    searchEnabled?: BoolFieldUpdateOperationsInput | boolean
    humanizerGuide?: NullableStringFieldUpdateOperationsInput | string | null
    maxWaitingDrafts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterSettingsCreateManyInput = {
    id?: string
    enabled?: boolean
    enabledAt?: Date | string | null
    timeZone?: string
    sessionHours?: WriterSettingsCreatesessionHoursInput | number[]
    mainModel?: string | null
    backupModels?: WriterSettingsCreatebackupModelsInput | string[]
    searchEnabled?: boolean
    humanizerGuide?: string | null
    maxWaitingDrafts?: number
    updatedAt?: Date | string
  }

  export type WriterSettingsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    enabledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    timeZone?: StringFieldUpdateOperationsInput | string
    sessionHours?: WriterSettingsUpdatesessionHoursInput | number[]
    mainModel?: NullableStringFieldUpdateOperationsInput | string | null
    backupModels?: WriterSettingsUpdatebackupModelsInput | string[]
    searchEnabled?: BoolFieldUpdateOperationsInput | boolean
    humanizerGuide?: NullableStringFieldUpdateOperationsInput | string | null
    maxWaitingDrafts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterSettingsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    enabledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    timeZone?: StringFieldUpdateOperationsInput | string
    sessionHours?: WriterSettingsUpdatesessionHoursInput | number[]
    mainModel?: NullableStringFieldUpdateOperationsInput | string | null
    backupModels?: WriterSettingsUpdatebackupModelsInput | string[]
    searchEnabled?: BoolFieldUpdateOperationsInput | boolean
    humanizerGuide?: NullableStringFieldUpdateOperationsInput | string | null
    maxWaitingDrafts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterKeyCreateInput = {
    id?: string
    label: string
    encrypted: string
    last4: string
    position: number
    status?: string
    statusAt?: Date | string | null
    createdAt?: Date | string
  }

  export type WriterKeyUncheckedCreateInput = {
    id?: string
    label: string
    encrypted: string
    last4: string
    position: number
    status?: string
    statusAt?: Date | string | null
    createdAt?: Date | string
  }

  export type WriterKeyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    encrypted?: StringFieldUpdateOperationsInput | string
    last4?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    statusAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterKeyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    encrypted?: StringFieldUpdateOperationsInput | string
    last4?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    statusAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterKeyCreateManyInput = {
    id?: string
    label: string
    encrypted: string
    last4: string
    position: number
    status?: string
    statusAt?: Date | string | null
    createdAt?: Date | string
  }

  export type WriterKeyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    encrypted?: StringFieldUpdateOperationsInput | string
    last4?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    statusAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterKeyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    encrypted?: StringFieldUpdateOperationsInput | string
    last4?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    statusAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterTopicCreateInput = {
    id?: string
    name: string
    postCategory: string
    enabled?: boolean
    searchSites?: WriterTopicCreatesearchSitesInput | string[]
    position?: number
    sources?: WriterSourceCreateNestedManyWithoutTopicInput
  }

  export type WriterTopicUncheckedCreateInput = {
    id?: string
    name: string
    postCategory: string
    enabled?: boolean
    searchSites?: WriterTopicCreatesearchSitesInput | string[]
    position?: number
    sources?: WriterSourceUncheckedCreateNestedManyWithoutTopicInput
  }

  export type WriterTopicUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
    sources?: WriterSourceUpdateManyWithoutTopicNestedInput
  }

  export type WriterTopicUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
    sources?: WriterSourceUncheckedUpdateManyWithoutTopicNestedInput
  }

  export type WriterTopicCreateManyInput = {
    id?: string
    name: string
    postCategory: string
    enabled?: boolean
    searchSites?: WriterTopicCreatesearchSitesInput | string[]
    position?: number
  }

  export type WriterTopicUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
  }

  export type WriterTopicUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
  }

  export type WriterSourceCreateInput = {
    id?: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
    topic: WriterTopicCreateNestedOneWithoutSourcesInput
    headlines?: WriterHeadlineCreateNestedManyWithoutSourceInput
  }

  export type WriterSourceUncheckedCreateInput = {
    id?: string
    topicId: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
    headlines?: WriterHeadlineUncheckedCreateNestedManyWithoutSourceInput
  }

  export type WriterSourceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
    topic?: WriterTopicUpdateOneRequiredWithoutSourcesNestedInput
    headlines?: WriterHeadlineUpdateManyWithoutSourceNestedInput
  }

  export type WriterSourceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    topicId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
    headlines?: WriterHeadlineUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WriterSourceCreateManyInput = {
    id?: string
    topicId: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
  }

  export type WriterSourceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
  }

  export type WriterSourceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    topicId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
  }

  export type WriterHeadlineCreateInput = {
    id?: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
    source: WriterSourceCreateNestedOneWithoutHeadlinesInput
  }

  export type WriterHeadlineUncheckedCreateInput = {
    id?: string
    sourceId: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
  }

  export type WriterHeadlineUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: WriterSourceUpdateOneRequiredWithoutHeadlinesNestedInput
  }

  export type WriterHeadlineUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterHeadlineCreateManyInput = {
    id?: string
    sourceId: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
  }

  export type WriterHeadlineUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterHeadlineUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sourceId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterRunCreateInput = {
    id?: string
    slot: string
    trigger: string
    status?: string
    step: string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: number
    requests?: number
    costUsd?: number
    modelsUsed?: WriterRunCreatemodelsUsedInput | string[]
    topicId?: string | null
    topicName?: string | null
    storyTitle?: string | null
    storyAt?: Date | string | null
    voice?: string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunCreatewarningsInput | string[]
    note?: string | null
    lockedUntil?: Date | string | null
    startedAt?: Date | string
    finishedAt?: Date | string | null
    firstPublishedAt?: Date | string | null
    post?: PostCreateNestedOneWithoutWriterRunInput
  }

  export type WriterRunUncheckedCreateInput = {
    id?: string
    slot: string
    trigger: string
    status?: string
    step: string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: number
    requests?: number
    costUsd?: number
    modelsUsed?: WriterRunCreatemodelsUsedInput | string[]
    topicId?: string | null
    topicName?: string | null
    storyTitle?: string | null
    storyAt?: Date | string | null
    voice?: string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunCreatewarningsInput | string[]
    note?: string | null
    lockedUntil?: Date | string | null
    startedAt?: Date | string
    finishedAt?: Date | string | null
    postId?: string | null
    firstPublishedAt?: Date | string | null
  }

  export type WriterRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    post?: PostUpdateOneWithoutWriterRunNestedInput
  }

  export type WriterRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WriterRunCreateManyInput = {
    id?: string
    slot: string
    trigger: string
    status?: string
    step: string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: number
    requests?: number
    costUsd?: number
    modelsUsed?: WriterRunCreatemodelsUsedInput | string[]
    topicId?: string | null
    topicName?: string | null
    storyTitle?: string | null
    storyAt?: Date | string | null
    voice?: string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunCreatewarningsInput | string[]
    note?: string | null
    lockedUntil?: Date | string | null
    startedAt?: Date | string
    finishedAt?: Date | string | null
    postId?: string | null
    firstPublishedAt?: Date | string | null
  }

  export type WriterRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WriterRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PostListRelationFilter = {
    every?: PostWhereInput
    some?: PostWhereInput
    none?: PostWhereInput
  }

  export type JobListRelationFilter = {
    every?: JobWhereInput
    some?: JobWhereInput
    none?: JobWhereInput
  }

  export type PostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type JobOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type CommentListRelationFilter = {
    every?: CommentWhereInput
    some?: CommentWhereInput
    none?: CommentWhereInput
  }

  export type WriterRunNullableScalarRelationFilter = {
    is?: WriterRunWhereInput | null
    isNot?: WriterRunWhereInput | null
  }

  export type PostDayListRelationFilter = {
    every?: PostDayWhereInput
    some?: PostDayWhereInput
    none?: PostDayWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CommentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostDayOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    content?: SortOrder
    excerpt?: SortOrder
    coverImage?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    views?: SortOrder
  }

  export type PostAvgOrderByAggregateInput = {
    views?: SortOrder
  }

  export type PostMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    content?: SortOrder
    excerpt?: SortOrder
    coverImage?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    views?: SortOrder
  }

  export type PostMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    content?: SortOrder
    excerpt?: SortOrder
    coverImage?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    authorId?: SortOrder
    views?: SortOrder
  }

  export type PostSumOrderByAggregateInput = {
    views?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type PostScalarRelationFilter = {
    is?: PostWhereInput
    isNot?: PostWhereInput
  }

  export type PostDayPostIdDayCompoundUniqueInput = {
    postId: string
    day: Date | string
  }

  export type PostDayCountOrderByAggregateInput = {
    postId?: SortOrder
    day?: SortOrder
    views?: SortOrder
  }

  export type PostDayAvgOrderByAggregateInput = {
    views?: SortOrder
  }

  export type PostDayMaxOrderByAggregateInput = {
    postId?: SortOrder
    day?: SortOrder
    views?: SortOrder
  }

  export type PostDayMinOrderByAggregateInput = {
    postId?: SortOrder
    day?: SortOrder
    views?: SortOrder
  }

  export type PostDaySumOrderByAggregateInput = {
    views?: SortOrder
  }

  export type CommentCountOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    name?: SortOrder
    email?: SortOrder
    isHidden?: SortOrder
    createdAt?: SortOrder
    postId?: SortOrder
  }

  export type CommentMaxOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    name?: SortOrder
    email?: SortOrder
    isHidden?: SortOrder
    createdAt?: SortOrder
    postId?: SortOrder
  }

  export type CommentMinOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    name?: SortOrder
    email?: SortOrder
    isHidden?: SortOrder
    createdAt?: SortOrder
    postId?: SortOrder
  }

  export type JobCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    company?: SortOrder
    location?: SortOrder
    type?: SortOrder
    salary?: SortOrder
    description?: SortOrder
    applyUrl?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    postedById?: SortOrder
  }

  export type JobMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    company?: SortOrder
    location?: SortOrder
    type?: SortOrder
    salary?: SortOrder
    description?: SortOrder
    applyUrl?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    postedById?: SortOrder
  }

  export type JobMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    company?: SortOrder
    location?: SortOrder
    type?: SortOrder
    salary?: SortOrder
    description?: SortOrder
    applyUrl?: SortOrder
    category?: SortOrder
    published?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    postedById?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type DeveloperCountOrderByAggregateInput = {
    id?: SortOrder
    tid?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    role?: SortOrder
    skills?: SortOrder
    githubUrl?: SortOrder
    country?: SortOrder
    createdAt?: SortOrder
  }

  export type DeveloperMaxOrderByAggregateInput = {
    id?: SortOrder
    tid?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    role?: SortOrder
    githubUrl?: SortOrder
    country?: SortOrder
    createdAt?: SortOrder
  }

  export type DeveloperMinOrderByAggregateInput = {
    id?: SortOrder
    tid?: SortOrder
    fullName?: SortOrder
    email?: SortOrder
    role?: SortOrder
    githubUrl?: SortOrder
    country?: SortOrder
    createdAt?: SortOrder
  }

  export type ServiceCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    line?: SortOrder
    audience?: SortOrder
    about?: SortOrder
    delivers?: SortOrder
    proof?: SortOrder
    art?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ServiceMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    line?: SortOrder
    audience?: SortOrder
    about?: SortOrder
    delivers?: SortOrder
    proof?: SortOrder
    art?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    line?: SortOrder
    audience?: SortOrder
    about?: SortOrder
    delivers?: SortOrder
    proof?: SortOrder
    art?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    title?: SortOrder
    kind?: SortOrder
    line?: SortOrder
    about?: SortOrder
    features?: SortOrder
    facts?: SortOrder
    url?: SortOrder
    linkText?: SortOrder
    icon?: SortOrder
    pictures?: SortOrder
    shape?: SortOrder
    featured?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    title?: SortOrder
    kind?: SortOrder
    line?: SortOrder
    about?: SortOrder
    features?: SortOrder
    facts?: SortOrder
    url?: SortOrder
    linkText?: SortOrder
    icon?: SortOrder
    shape?: SortOrder
    featured?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    title?: SortOrder
    kind?: SortOrder
    line?: SortOrder
    about?: SortOrder
    features?: SortOrder
    facts?: SortOrder
    url?: SortOrder
    linkText?: SortOrder
    icon?: SortOrder
    shape?: SortOrder
    featured?: SortOrder
    status?: SortOrder
    position?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type EnquiryCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    service?: SortOrder
    message?: SortOrder
    budget?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnquiryMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    service?: SortOrder
    message?: SortOrder
    budget?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnquiryMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    service?: SortOrder
    message?: SortOrder
    budget?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type IntNullableListFilter<$PrismaModel = never> = {
    equals?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    has?: number | IntFieldRefInput<$PrismaModel> | null
    hasEvery?: number[] | ListIntFieldRefInput<$PrismaModel>
    hasSome?: number[] | ListIntFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type WriterSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    enabled?: SortOrder
    enabledAt?: SortOrder
    timeZone?: SortOrder
    sessionHours?: SortOrder
    mainModel?: SortOrder
    backupModels?: SortOrder
    searchEnabled?: SortOrder
    humanizerGuide?: SortOrder
    maxWaitingDrafts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WriterSettingsAvgOrderByAggregateInput = {
    sessionHours?: SortOrder
    maxWaitingDrafts?: SortOrder
  }

  export type WriterSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    enabled?: SortOrder
    enabledAt?: SortOrder
    timeZone?: SortOrder
    mainModel?: SortOrder
    searchEnabled?: SortOrder
    humanizerGuide?: SortOrder
    maxWaitingDrafts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WriterSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    enabled?: SortOrder
    enabledAt?: SortOrder
    timeZone?: SortOrder
    mainModel?: SortOrder
    searchEnabled?: SortOrder
    humanizerGuide?: SortOrder
    maxWaitingDrafts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WriterSettingsSumOrderByAggregateInput = {
    sessionHours?: SortOrder
    maxWaitingDrafts?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type WriterKeyCountOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    encrypted?: SortOrder
    last4?: SortOrder
    position?: SortOrder
    status?: SortOrder
    statusAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WriterKeyAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type WriterKeyMaxOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    encrypted?: SortOrder
    last4?: SortOrder
    position?: SortOrder
    status?: SortOrder
    statusAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WriterKeyMinOrderByAggregateInput = {
    id?: SortOrder
    label?: SortOrder
    encrypted?: SortOrder
    last4?: SortOrder
    position?: SortOrder
    status?: SortOrder
    statusAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WriterKeySumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type WriterSourceListRelationFilter = {
    every?: WriterSourceWhereInput
    some?: WriterSourceWhereInput
    none?: WriterSourceWhereInput
  }

  export type WriterSourceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WriterTopicCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    postCategory?: SortOrder
    enabled?: SortOrder
    searchSites?: SortOrder
    position?: SortOrder
  }

  export type WriterTopicAvgOrderByAggregateInput = {
    position?: SortOrder
  }

  export type WriterTopicMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    postCategory?: SortOrder
    enabled?: SortOrder
    position?: SortOrder
  }

  export type WriterTopicMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    postCategory?: SortOrder
    enabled?: SortOrder
    position?: SortOrder
  }

  export type WriterTopicSumOrderByAggregateInput = {
    position?: SortOrder
  }

  export type WriterTopicScalarRelationFilter = {
    is?: WriterTopicWhereInput
    isNot?: WriterTopicWhereInput
  }

  export type WriterHeadlineListRelationFilter = {
    every?: WriterHeadlineWhereInput
    some?: WriterHeadlineWhereInput
    none?: WriterHeadlineWhereInput
  }

  export type WriterHeadlineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WriterSourceCountOrderByAggregateInput = {
    id?: SortOrder
    topicId?: SortOrder
    name?: SortOrder
    feedUrl?: SortOrder
    enabled?: SortOrder
    lastOkAt?: SortOrder
    lastError?: SortOrder
    failures?: SortOrder
  }

  export type WriterSourceAvgOrderByAggregateInput = {
    failures?: SortOrder
  }

  export type WriterSourceMaxOrderByAggregateInput = {
    id?: SortOrder
    topicId?: SortOrder
    name?: SortOrder
    feedUrl?: SortOrder
    enabled?: SortOrder
    lastOkAt?: SortOrder
    lastError?: SortOrder
    failures?: SortOrder
  }

  export type WriterSourceMinOrderByAggregateInput = {
    id?: SortOrder
    topicId?: SortOrder
    name?: SortOrder
    feedUrl?: SortOrder
    enabled?: SortOrder
    lastOkAt?: SortOrder
    lastError?: SortOrder
    failures?: SortOrder
  }

  export type WriterSourceSumOrderByAggregateInput = {
    failures?: SortOrder
  }

  export type WriterSourceScalarRelationFilter = {
    is?: WriterSourceWhereInput
    isNot?: WriterSourceWhereInput
  }

  export type WriterHeadlineCountOrderByAggregateInput = {
    id?: SortOrder
    sourceId?: SortOrder
    url?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    fullText?: SortOrder
    publishedAt?: SortOrder
    collectedAt?: SortOrder
  }

  export type WriterHeadlineMaxOrderByAggregateInput = {
    id?: SortOrder
    sourceId?: SortOrder
    url?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    fullText?: SortOrder
    publishedAt?: SortOrder
    collectedAt?: SortOrder
  }

  export type WriterHeadlineMinOrderByAggregateInput = {
    id?: SortOrder
    sourceId?: SortOrder
    url?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    fullText?: SortOrder
    publishedAt?: SortOrder
    collectedAt?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type PostNullableScalarRelationFilter = {
    is?: PostWhereInput | null
    isNot?: PostWhereInput | null
  }

  export type WriterRunCountOrderByAggregateInput = {
    id?: SortOrder
    slot?: SortOrder
    trigger?: SortOrder
    status?: SortOrder
    step?: SortOrder
    state?: SortOrder
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
    modelsUsed?: SortOrder
    topicId?: SortOrder
    topicName?: SortOrder
    storyTitle?: SortOrder
    storyAt?: SortOrder
    voice?: SortOrder
    sources?: SortOrder
    warnings?: SortOrder
    note?: SortOrder
    lockedUntil?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    postId?: SortOrder
    firstPublishedAt?: SortOrder
  }

  export type WriterRunAvgOrderByAggregateInput = {
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
  }

  export type WriterRunMaxOrderByAggregateInput = {
    id?: SortOrder
    slot?: SortOrder
    trigger?: SortOrder
    status?: SortOrder
    step?: SortOrder
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
    topicId?: SortOrder
    topicName?: SortOrder
    storyTitle?: SortOrder
    storyAt?: SortOrder
    voice?: SortOrder
    note?: SortOrder
    lockedUntil?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    postId?: SortOrder
    firstPublishedAt?: SortOrder
  }

  export type WriterRunMinOrderByAggregateInput = {
    id?: SortOrder
    slot?: SortOrder
    trigger?: SortOrder
    status?: SortOrder
    step?: SortOrder
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
    topicId?: SortOrder
    topicName?: SortOrder
    storyTitle?: SortOrder
    storyAt?: SortOrder
    voice?: SortOrder
    note?: SortOrder
    lockedUntil?: SortOrder
    startedAt?: SortOrder
    finishedAt?: SortOrder
    postId?: SortOrder
    firstPublishedAt?: SortOrder
  }

  export type WriterRunSumOrderByAggregateInput = {
    attempts?: SortOrder
    requests?: SortOrder
    costUsd?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type PostCreateNestedManyWithoutAuthorInput = {
    create?: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput> | PostCreateWithoutAuthorInput[] | PostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuthorInput | PostCreateOrConnectWithoutAuthorInput[]
    createMany?: PostCreateManyAuthorInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type JobCreateNestedManyWithoutPostedByInput = {
    create?: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput> | JobCreateWithoutPostedByInput[] | JobUncheckedCreateWithoutPostedByInput[]
    connectOrCreate?: JobCreateOrConnectWithoutPostedByInput | JobCreateOrConnectWithoutPostedByInput[]
    createMany?: JobCreateManyPostedByInputEnvelope
    connect?: JobWhereUniqueInput | JobWhereUniqueInput[]
  }

  export type PostUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput> | PostCreateWithoutAuthorInput[] | PostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuthorInput | PostCreateOrConnectWithoutAuthorInput[]
    createMany?: PostCreateManyAuthorInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type JobUncheckedCreateNestedManyWithoutPostedByInput = {
    create?: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput> | JobCreateWithoutPostedByInput[] | JobUncheckedCreateWithoutPostedByInput[]
    connectOrCreate?: JobCreateOrConnectWithoutPostedByInput | JobCreateOrConnectWithoutPostedByInput[]
    createMany?: JobCreateManyPostedByInputEnvelope
    connect?: JobWhereUniqueInput | JobWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PostUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput> | PostCreateWithoutAuthorInput[] | PostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuthorInput | PostCreateOrConnectWithoutAuthorInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutAuthorInput | PostUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: PostCreateManyAuthorInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutAuthorInput | PostUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: PostUpdateManyWithWhereWithoutAuthorInput | PostUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type JobUpdateManyWithoutPostedByNestedInput = {
    create?: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput> | JobCreateWithoutPostedByInput[] | JobUncheckedCreateWithoutPostedByInput[]
    connectOrCreate?: JobCreateOrConnectWithoutPostedByInput | JobCreateOrConnectWithoutPostedByInput[]
    upsert?: JobUpsertWithWhereUniqueWithoutPostedByInput | JobUpsertWithWhereUniqueWithoutPostedByInput[]
    createMany?: JobCreateManyPostedByInputEnvelope
    set?: JobWhereUniqueInput | JobWhereUniqueInput[]
    disconnect?: JobWhereUniqueInput | JobWhereUniqueInput[]
    delete?: JobWhereUniqueInput | JobWhereUniqueInput[]
    connect?: JobWhereUniqueInput | JobWhereUniqueInput[]
    update?: JobUpdateWithWhereUniqueWithoutPostedByInput | JobUpdateWithWhereUniqueWithoutPostedByInput[]
    updateMany?: JobUpdateManyWithWhereWithoutPostedByInput | JobUpdateManyWithWhereWithoutPostedByInput[]
    deleteMany?: JobScalarWhereInput | JobScalarWhereInput[]
  }

  export type PostUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput> | PostCreateWithoutAuthorInput[] | PostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuthorInput | PostCreateOrConnectWithoutAuthorInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutAuthorInput | PostUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: PostCreateManyAuthorInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutAuthorInput | PostUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: PostUpdateManyWithWhereWithoutAuthorInput | PostUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type JobUncheckedUpdateManyWithoutPostedByNestedInput = {
    create?: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput> | JobCreateWithoutPostedByInput[] | JobUncheckedCreateWithoutPostedByInput[]
    connectOrCreate?: JobCreateOrConnectWithoutPostedByInput | JobCreateOrConnectWithoutPostedByInput[]
    upsert?: JobUpsertWithWhereUniqueWithoutPostedByInput | JobUpsertWithWhereUniqueWithoutPostedByInput[]
    createMany?: JobCreateManyPostedByInputEnvelope
    set?: JobWhereUniqueInput | JobWhereUniqueInput[]
    disconnect?: JobWhereUniqueInput | JobWhereUniqueInput[]
    delete?: JobWhereUniqueInput | JobWhereUniqueInput[]
    connect?: JobWhereUniqueInput | JobWhereUniqueInput[]
    update?: JobUpdateWithWhereUniqueWithoutPostedByInput | JobUpdateWithWhereUniqueWithoutPostedByInput[]
    updateMany?: JobUpdateManyWithWhereWithoutPostedByInput | JobUpdateManyWithWhereWithoutPostedByInput[]
    deleteMany?: JobScalarWhereInput | JobScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutPostsInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    connect?: UserWhereUniqueInput
  }

  export type CommentCreateNestedManyWithoutPostInput = {
    create?: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput> | CommentCreateWithoutPostInput[] | CommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentCreateOrConnectWithoutPostInput | CommentCreateOrConnectWithoutPostInput[]
    createMany?: CommentCreateManyPostInputEnvelope
    connect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
  }

  export type WriterRunCreateNestedOneWithoutPostInput = {
    create?: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
    connectOrCreate?: WriterRunCreateOrConnectWithoutPostInput
    connect?: WriterRunWhereUniqueInput
  }

  export type PostDayCreateNestedManyWithoutPostInput = {
    create?: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput> | PostDayCreateWithoutPostInput[] | PostDayUncheckedCreateWithoutPostInput[]
    connectOrCreate?: PostDayCreateOrConnectWithoutPostInput | PostDayCreateOrConnectWithoutPostInput[]
    createMany?: PostDayCreateManyPostInputEnvelope
    connect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
  }

  export type CommentUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput> | CommentCreateWithoutPostInput[] | CommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentCreateOrConnectWithoutPostInput | CommentCreateOrConnectWithoutPostInput[]
    createMany?: CommentCreateManyPostInputEnvelope
    connect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
  }

  export type WriterRunUncheckedCreateNestedOneWithoutPostInput = {
    create?: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
    connectOrCreate?: WriterRunCreateOrConnectWithoutPostInput
    connect?: WriterRunWhereUniqueInput
  }

  export type PostDayUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput> | PostDayCreateWithoutPostInput[] | PostDayUncheckedCreateWithoutPostInput[]
    connectOrCreate?: PostDayCreateOrConnectWithoutPostInput | PostDayCreateOrConnectWithoutPostInput[]
    createMany?: PostDayCreateManyPostInputEnvelope
    connect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    upsert?: UserUpsertWithoutPostsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPostsInput, UserUpdateWithoutPostsInput>, UserUncheckedUpdateWithoutPostsInput>
  }

  export type CommentUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput> | CommentCreateWithoutPostInput[] | CommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentCreateOrConnectWithoutPostInput | CommentCreateOrConnectWithoutPostInput[]
    upsert?: CommentUpsertWithWhereUniqueWithoutPostInput | CommentUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommentCreateManyPostInputEnvelope
    set?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    disconnect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    delete?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    connect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    update?: CommentUpdateWithWhereUniqueWithoutPostInput | CommentUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommentUpdateManyWithWhereWithoutPostInput | CommentUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommentScalarWhereInput | CommentScalarWhereInput[]
  }

  export type WriterRunUpdateOneWithoutPostNestedInput = {
    create?: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
    connectOrCreate?: WriterRunCreateOrConnectWithoutPostInput
    upsert?: WriterRunUpsertWithoutPostInput
    disconnect?: WriterRunWhereInput | boolean
    delete?: WriterRunWhereInput | boolean
    connect?: WriterRunWhereUniqueInput
    update?: XOR<XOR<WriterRunUpdateToOneWithWhereWithoutPostInput, WriterRunUpdateWithoutPostInput>, WriterRunUncheckedUpdateWithoutPostInput>
  }

  export type PostDayUpdateManyWithoutPostNestedInput = {
    create?: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput> | PostDayCreateWithoutPostInput[] | PostDayUncheckedCreateWithoutPostInput[]
    connectOrCreate?: PostDayCreateOrConnectWithoutPostInput | PostDayCreateOrConnectWithoutPostInput[]
    upsert?: PostDayUpsertWithWhereUniqueWithoutPostInput | PostDayUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: PostDayCreateManyPostInputEnvelope
    set?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    disconnect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    delete?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    connect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    update?: PostDayUpdateWithWhereUniqueWithoutPostInput | PostDayUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: PostDayUpdateManyWithWhereWithoutPostInput | PostDayUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: PostDayScalarWhereInput | PostDayScalarWhereInput[]
  }

  export type CommentUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput> | CommentCreateWithoutPostInput[] | CommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentCreateOrConnectWithoutPostInput | CommentCreateOrConnectWithoutPostInput[]
    upsert?: CommentUpsertWithWhereUniqueWithoutPostInput | CommentUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommentCreateManyPostInputEnvelope
    set?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    disconnect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    delete?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    connect?: CommentWhereUniqueInput | CommentWhereUniqueInput[]
    update?: CommentUpdateWithWhereUniqueWithoutPostInput | CommentUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommentUpdateManyWithWhereWithoutPostInput | CommentUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommentScalarWhereInput | CommentScalarWhereInput[]
  }

  export type WriterRunUncheckedUpdateOneWithoutPostNestedInput = {
    create?: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
    connectOrCreate?: WriterRunCreateOrConnectWithoutPostInput
    upsert?: WriterRunUpsertWithoutPostInput
    disconnect?: WriterRunWhereInput | boolean
    delete?: WriterRunWhereInput | boolean
    connect?: WriterRunWhereUniqueInput
    update?: XOR<XOR<WriterRunUpdateToOneWithWhereWithoutPostInput, WriterRunUpdateWithoutPostInput>, WriterRunUncheckedUpdateWithoutPostInput>
  }

  export type PostDayUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput> | PostDayCreateWithoutPostInput[] | PostDayUncheckedCreateWithoutPostInput[]
    connectOrCreate?: PostDayCreateOrConnectWithoutPostInput | PostDayCreateOrConnectWithoutPostInput[]
    upsert?: PostDayUpsertWithWhereUniqueWithoutPostInput | PostDayUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: PostDayCreateManyPostInputEnvelope
    set?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    disconnect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    delete?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    connect?: PostDayWhereUniqueInput | PostDayWhereUniqueInput[]
    update?: PostDayUpdateWithWhereUniqueWithoutPostInput | PostDayUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: PostDayUpdateManyWithWhereWithoutPostInput | PostDayUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: PostDayScalarWhereInput | PostDayScalarWhereInput[]
  }

  export type PostCreateNestedOneWithoutDaysInput = {
    create?: XOR<PostCreateWithoutDaysInput, PostUncheckedCreateWithoutDaysInput>
    connectOrCreate?: PostCreateOrConnectWithoutDaysInput
    connect?: PostWhereUniqueInput
  }

  export type PostUpdateOneRequiredWithoutDaysNestedInput = {
    create?: XOR<PostCreateWithoutDaysInput, PostUncheckedCreateWithoutDaysInput>
    connectOrCreate?: PostCreateOrConnectWithoutDaysInput
    upsert?: PostUpsertWithoutDaysInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutDaysInput, PostUpdateWithoutDaysInput>, PostUncheckedUpdateWithoutDaysInput>
  }

  export type PostCreateNestedOneWithoutCommentsInput = {
    create?: XOR<PostCreateWithoutCommentsInput, PostUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: PostCreateOrConnectWithoutCommentsInput
    connect?: PostWhereUniqueInput
  }

  export type PostUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<PostCreateWithoutCommentsInput, PostUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: PostCreateOrConnectWithoutCommentsInput
    upsert?: PostUpsertWithoutCommentsInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutCommentsInput, PostUpdateWithoutCommentsInput>, PostUncheckedUpdateWithoutCommentsInput>
  }

  export type UserCreateNestedOneWithoutJobsInput = {
    create?: XOR<UserCreateWithoutJobsInput, UserUncheckedCreateWithoutJobsInput>
    connectOrCreate?: UserCreateOrConnectWithoutJobsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutJobsNestedInput = {
    create?: XOR<UserCreateWithoutJobsInput, UserUncheckedCreateWithoutJobsInput>
    connectOrCreate?: UserCreateOrConnectWithoutJobsInput
    upsert?: UserUpsertWithoutJobsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutJobsInput, UserUpdateWithoutJobsInput>, UserUncheckedUpdateWithoutJobsInput>
  }

  export type DeveloperCreateskillsInput = {
    set: string[]
  }

  export type DeveloperUpdateskillsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ProductCreatepicturesInput = {
    set: string[]
  }

  export type ProductUpdatepicturesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WriterSettingsCreatesessionHoursInput = {
    set: number[]
  }

  export type WriterSettingsCreatebackupModelsInput = {
    set: string[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type WriterSettingsUpdatesessionHoursInput = {
    set?: number[]
    push?: number | number[]
  }

  export type WriterSettingsUpdatebackupModelsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WriterTopicCreatesearchSitesInput = {
    set: string[]
  }

  export type WriterSourceCreateNestedManyWithoutTopicInput = {
    create?: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput> | WriterSourceCreateWithoutTopicInput[] | WriterSourceUncheckedCreateWithoutTopicInput[]
    connectOrCreate?: WriterSourceCreateOrConnectWithoutTopicInput | WriterSourceCreateOrConnectWithoutTopicInput[]
    createMany?: WriterSourceCreateManyTopicInputEnvelope
    connect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
  }

  export type WriterSourceUncheckedCreateNestedManyWithoutTopicInput = {
    create?: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput> | WriterSourceCreateWithoutTopicInput[] | WriterSourceUncheckedCreateWithoutTopicInput[]
    connectOrCreate?: WriterSourceCreateOrConnectWithoutTopicInput | WriterSourceCreateOrConnectWithoutTopicInput[]
    createMany?: WriterSourceCreateManyTopicInputEnvelope
    connect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
  }

  export type WriterTopicUpdatesearchSitesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WriterSourceUpdateManyWithoutTopicNestedInput = {
    create?: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput> | WriterSourceCreateWithoutTopicInput[] | WriterSourceUncheckedCreateWithoutTopicInput[]
    connectOrCreate?: WriterSourceCreateOrConnectWithoutTopicInput | WriterSourceCreateOrConnectWithoutTopicInput[]
    upsert?: WriterSourceUpsertWithWhereUniqueWithoutTopicInput | WriterSourceUpsertWithWhereUniqueWithoutTopicInput[]
    createMany?: WriterSourceCreateManyTopicInputEnvelope
    set?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    disconnect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    delete?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    connect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    update?: WriterSourceUpdateWithWhereUniqueWithoutTopicInput | WriterSourceUpdateWithWhereUniqueWithoutTopicInput[]
    updateMany?: WriterSourceUpdateManyWithWhereWithoutTopicInput | WriterSourceUpdateManyWithWhereWithoutTopicInput[]
    deleteMany?: WriterSourceScalarWhereInput | WriterSourceScalarWhereInput[]
  }

  export type WriterSourceUncheckedUpdateManyWithoutTopicNestedInput = {
    create?: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput> | WriterSourceCreateWithoutTopicInput[] | WriterSourceUncheckedCreateWithoutTopicInput[]
    connectOrCreate?: WriterSourceCreateOrConnectWithoutTopicInput | WriterSourceCreateOrConnectWithoutTopicInput[]
    upsert?: WriterSourceUpsertWithWhereUniqueWithoutTopicInput | WriterSourceUpsertWithWhereUniqueWithoutTopicInput[]
    createMany?: WriterSourceCreateManyTopicInputEnvelope
    set?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    disconnect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    delete?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    connect?: WriterSourceWhereUniqueInput | WriterSourceWhereUniqueInput[]
    update?: WriterSourceUpdateWithWhereUniqueWithoutTopicInput | WriterSourceUpdateWithWhereUniqueWithoutTopicInput[]
    updateMany?: WriterSourceUpdateManyWithWhereWithoutTopicInput | WriterSourceUpdateManyWithWhereWithoutTopicInput[]
    deleteMany?: WriterSourceScalarWhereInput | WriterSourceScalarWhereInput[]
  }

  export type WriterTopicCreateNestedOneWithoutSourcesInput = {
    create?: XOR<WriterTopicCreateWithoutSourcesInput, WriterTopicUncheckedCreateWithoutSourcesInput>
    connectOrCreate?: WriterTopicCreateOrConnectWithoutSourcesInput
    connect?: WriterTopicWhereUniqueInput
  }

  export type WriterHeadlineCreateNestedManyWithoutSourceInput = {
    create?: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput> | WriterHeadlineCreateWithoutSourceInput[] | WriterHeadlineUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WriterHeadlineCreateOrConnectWithoutSourceInput | WriterHeadlineCreateOrConnectWithoutSourceInput[]
    createMany?: WriterHeadlineCreateManySourceInputEnvelope
    connect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
  }

  export type WriterHeadlineUncheckedCreateNestedManyWithoutSourceInput = {
    create?: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput> | WriterHeadlineCreateWithoutSourceInput[] | WriterHeadlineUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WriterHeadlineCreateOrConnectWithoutSourceInput | WriterHeadlineCreateOrConnectWithoutSourceInput[]
    createMany?: WriterHeadlineCreateManySourceInputEnvelope
    connect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
  }

  export type WriterTopicUpdateOneRequiredWithoutSourcesNestedInput = {
    create?: XOR<WriterTopicCreateWithoutSourcesInput, WriterTopicUncheckedCreateWithoutSourcesInput>
    connectOrCreate?: WriterTopicCreateOrConnectWithoutSourcesInput
    upsert?: WriterTopicUpsertWithoutSourcesInput
    connect?: WriterTopicWhereUniqueInput
    update?: XOR<XOR<WriterTopicUpdateToOneWithWhereWithoutSourcesInput, WriterTopicUpdateWithoutSourcesInput>, WriterTopicUncheckedUpdateWithoutSourcesInput>
  }

  export type WriterHeadlineUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput> | WriterHeadlineCreateWithoutSourceInput[] | WriterHeadlineUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WriterHeadlineCreateOrConnectWithoutSourceInput | WriterHeadlineCreateOrConnectWithoutSourceInput[]
    upsert?: WriterHeadlineUpsertWithWhereUniqueWithoutSourceInput | WriterHeadlineUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WriterHeadlineCreateManySourceInputEnvelope
    set?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    disconnect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    delete?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    connect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    update?: WriterHeadlineUpdateWithWhereUniqueWithoutSourceInput | WriterHeadlineUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WriterHeadlineUpdateManyWithWhereWithoutSourceInput | WriterHeadlineUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WriterHeadlineScalarWhereInput | WriterHeadlineScalarWhereInput[]
  }

  export type WriterHeadlineUncheckedUpdateManyWithoutSourceNestedInput = {
    create?: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput> | WriterHeadlineCreateWithoutSourceInput[] | WriterHeadlineUncheckedCreateWithoutSourceInput[]
    connectOrCreate?: WriterHeadlineCreateOrConnectWithoutSourceInput | WriterHeadlineCreateOrConnectWithoutSourceInput[]
    upsert?: WriterHeadlineUpsertWithWhereUniqueWithoutSourceInput | WriterHeadlineUpsertWithWhereUniqueWithoutSourceInput[]
    createMany?: WriterHeadlineCreateManySourceInputEnvelope
    set?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    disconnect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    delete?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    connect?: WriterHeadlineWhereUniqueInput | WriterHeadlineWhereUniqueInput[]
    update?: WriterHeadlineUpdateWithWhereUniqueWithoutSourceInput | WriterHeadlineUpdateWithWhereUniqueWithoutSourceInput[]
    updateMany?: WriterHeadlineUpdateManyWithWhereWithoutSourceInput | WriterHeadlineUpdateManyWithWhereWithoutSourceInput[]
    deleteMany?: WriterHeadlineScalarWhereInput | WriterHeadlineScalarWhereInput[]
  }

  export type WriterSourceCreateNestedOneWithoutHeadlinesInput = {
    create?: XOR<WriterSourceCreateWithoutHeadlinesInput, WriterSourceUncheckedCreateWithoutHeadlinesInput>
    connectOrCreate?: WriterSourceCreateOrConnectWithoutHeadlinesInput
    connect?: WriterSourceWhereUniqueInput
  }

  export type WriterSourceUpdateOneRequiredWithoutHeadlinesNestedInput = {
    create?: XOR<WriterSourceCreateWithoutHeadlinesInput, WriterSourceUncheckedCreateWithoutHeadlinesInput>
    connectOrCreate?: WriterSourceCreateOrConnectWithoutHeadlinesInput
    upsert?: WriterSourceUpsertWithoutHeadlinesInput
    connect?: WriterSourceWhereUniqueInput
    update?: XOR<XOR<WriterSourceUpdateToOneWithWhereWithoutHeadlinesInput, WriterSourceUpdateWithoutHeadlinesInput>, WriterSourceUncheckedUpdateWithoutHeadlinesInput>
  }

  export type WriterRunCreatemodelsUsedInput = {
    set: string[]
  }

  export type WriterRunCreatewarningsInput = {
    set: string[]
  }

  export type PostCreateNestedOneWithoutWriterRunInput = {
    create?: XOR<PostCreateWithoutWriterRunInput, PostUncheckedCreateWithoutWriterRunInput>
    connectOrCreate?: PostCreateOrConnectWithoutWriterRunInput
    connect?: PostWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WriterRunUpdatemodelsUsedInput = {
    set?: string[]
    push?: string | string[]
  }

  export type WriterRunUpdatewarningsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PostUpdateOneWithoutWriterRunNestedInput = {
    create?: XOR<PostCreateWithoutWriterRunInput, PostUncheckedCreateWithoutWriterRunInput>
    connectOrCreate?: PostCreateOrConnectWithoutWriterRunInput
    upsert?: PostUpsertWithoutWriterRunInput
    disconnect?: PostWhereInput | boolean
    delete?: PostWhereInput | boolean
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutWriterRunInput, PostUpdateWithoutWriterRunInput>, PostUncheckedUpdateWithoutWriterRunInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type PostCreateWithoutAuthorInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    comments?: CommentCreateNestedManyWithoutPostInput
    writerRun?: WriterRunCreateNestedOneWithoutPostInput
    days?: PostDayCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutAuthorInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    comments?: CommentUncheckedCreateNestedManyWithoutPostInput
    writerRun?: WriterRunUncheckedCreateNestedOneWithoutPostInput
    days?: PostDayUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutAuthorInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput>
  }

  export type PostCreateManyAuthorInputEnvelope = {
    data: PostCreateManyAuthorInput | PostCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type JobCreateWithoutPostedByInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobUncheckedCreateWithoutPostedByInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type JobCreateOrConnectWithoutPostedByInput = {
    where: JobWhereUniqueInput
    create: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput>
  }

  export type JobCreateManyPostedByInputEnvelope = {
    data: JobCreateManyPostedByInput | JobCreateManyPostedByInput[]
    skipDuplicates?: boolean
  }

  export type PostUpsertWithWhereUniqueWithoutAuthorInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutAuthorInput, PostUncheckedUpdateWithoutAuthorInput>
    create: XOR<PostCreateWithoutAuthorInput, PostUncheckedCreateWithoutAuthorInput>
  }

  export type PostUpdateWithWhereUniqueWithoutAuthorInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutAuthorInput, PostUncheckedUpdateWithoutAuthorInput>
  }

  export type PostUpdateManyWithWhereWithoutAuthorInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutAuthorInput>
  }

  export type PostScalarWhereInput = {
    AND?: PostScalarWhereInput | PostScalarWhereInput[]
    OR?: PostScalarWhereInput[]
    NOT?: PostScalarWhereInput | PostScalarWhereInput[]
    id?: StringFilter<"Post"> | string
    title?: StringFilter<"Post"> | string
    slug?: StringFilter<"Post"> | string
    content?: StringFilter<"Post"> | string
    excerpt?: StringNullableFilter<"Post"> | string | null
    coverImage?: StringNullableFilter<"Post"> | string | null
    category?: StringNullableFilter<"Post"> | string | null
    published?: BoolFilter<"Post"> | boolean
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    authorId?: StringFilter<"Post"> | string
    views?: IntFilter<"Post"> | number
  }

  export type JobUpsertWithWhereUniqueWithoutPostedByInput = {
    where: JobWhereUniqueInput
    update: XOR<JobUpdateWithoutPostedByInput, JobUncheckedUpdateWithoutPostedByInput>
    create: XOR<JobCreateWithoutPostedByInput, JobUncheckedCreateWithoutPostedByInput>
  }

  export type JobUpdateWithWhereUniqueWithoutPostedByInput = {
    where: JobWhereUniqueInput
    data: XOR<JobUpdateWithoutPostedByInput, JobUncheckedUpdateWithoutPostedByInput>
  }

  export type JobUpdateManyWithWhereWithoutPostedByInput = {
    where: JobScalarWhereInput
    data: XOR<JobUpdateManyMutationInput, JobUncheckedUpdateManyWithoutPostedByInput>
  }

  export type JobScalarWhereInput = {
    AND?: JobScalarWhereInput | JobScalarWhereInput[]
    OR?: JobScalarWhereInput[]
    NOT?: JobScalarWhereInput | JobScalarWhereInput[]
    id?: StringFilter<"Job"> | string
    title?: StringFilter<"Job"> | string
    slug?: StringFilter<"Job"> | string
    company?: StringFilter<"Job"> | string
    location?: StringFilter<"Job"> | string
    type?: StringFilter<"Job"> | string
    salary?: StringNullableFilter<"Job"> | string | null
    description?: StringFilter<"Job"> | string
    applyUrl?: StringFilter<"Job"> | string
    category?: StringNullableFilter<"Job"> | string | null
    published?: BoolFilter<"Job"> | boolean
    createdAt?: DateTimeFilter<"Job"> | Date | string
    updatedAt?: DateTimeFilter<"Job"> | Date | string
    postedById?: StringFilter<"Job"> | string
  }

  export type UserCreateWithoutPostsInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    jobs?: JobCreateNestedManyWithoutPostedByInput
  }

  export type UserUncheckedCreateWithoutPostsInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    jobs?: JobUncheckedCreateNestedManyWithoutPostedByInput
  }

  export type UserCreateOrConnectWithoutPostsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
  }

  export type CommentCreateWithoutPostInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
  }

  export type CommentUncheckedCreateWithoutPostInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
  }

  export type CommentCreateOrConnectWithoutPostInput = {
    where: CommentWhereUniqueInput
    create: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput>
  }

  export type CommentCreateManyPostInputEnvelope = {
    data: CommentCreateManyPostInput | CommentCreateManyPostInput[]
    skipDuplicates?: boolean
  }

  export type WriterRunCreateWithoutPostInput = {
    id?: string
    slot: string
    trigger: string
    status?: string
    step: string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: number
    requests?: number
    costUsd?: number
    modelsUsed?: WriterRunCreatemodelsUsedInput | string[]
    topicId?: string | null
    topicName?: string | null
    storyTitle?: string | null
    storyAt?: Date | string | null
    voice?: string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunCreatewarningsInput | string[]
    note?: string | null
    lockedUntil?: Date | string | null
    startedAt?: Date | string
    finishedAt?: Date | string | null
    firstPublishedAt?: Date | string | null
  }

  export type WriterRunUncheckedCreateWithoutPostInput = {
    id?: string
    slot: string
    trigger: string
    status?: string
    step: string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: number
    requests?: number
    costUsd?: number
    modelsUsed?: WriterRunCreatemodelsUsedInput | string[]
    topicId?: string | null
    topicName?: string | null
    storyTitle?: string | null
    storyAt?: Date | string | null
    voice?: string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunCreatewarningsInput | string[]
    note?: string | null
    lockedUntil?: Date | string | null
    startedAt?: Date | string
    finishedAt?: Date | string | null
    firstPublishedAt?: Date | string | null
  }

  export type WriterRunCreateOrConnectWithoutPostInput = {
    where: WriterRunWhereUniqueInput
    create: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
  }

  export type PostDayCreateWithoutPostInput = {
    day: Date | string
    views?: number
  }

  export type PostDayUncheckedCreateWithoutPostInput = {
    day: Date | string
    views?: number
  }

  export type PostDayCreateOrConnectWithoutPostInput = {
    where: PostDayWhereUniqueInput
    create: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput>
  }

  export type PostDayCreateManyPostInputEnvelope = {
    data: PostDayCreateManyPostInput | PostDayCreateManyPostInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutPostsInput = {
    update: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPostsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    jobs?: JobUpdateManyWithoutPostedByNestedInput
  }

  export type UserUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    jobs?: JobUncheckedUpdateManyWithoutPostedByNestedInput
  }

  export type CommentUpsertWithWhereUniqueWithoutPostInput = {
    where: CommentWhereUniqueInput
    update: XOR<CommentUpdateWithoutPostInput, CommentUncheckedUpdateWithoutPostInput>
    create: XOR<CommentCreateWithoutPostInput, CommentUncheckedCreateWithoutPostInput>
  }

  export type CommentUpdateWithWhereUniqueWithoutPostInput = {
    where: CommentWhereUniqueInput
    data: XOR<CommentUpdateWithoutPostInput, CommentUncheckedUpdateWithoutPostInput>
  }

  export type CommentUpdateManyWithWhereWithoutPostInput = {
    where: CommentScalarWhereInput
    data: XOR<CommentUpdateManyMutationInput, CommentUncheckedUpdateManyWithoutPostInput>
  }

  export type CommentScalarWhereInput = {
    AND?: CommentScalarWhereInput | CommentScalarWhereInput[]
    OR?: CommentScalarWhereInput[]
    NOT?: CommentScalarWhereInput | CommentScalarWhereInput[]
    id?: StringFilter<"Comment"> | string
    content?: StringFilter<"Comment"> | string
    name?: StringNullableFilter<"Comment"> | string | null
    email?: StringNullableFilter<"Comment"> | string | null
    isHidden?: BoolFilter<"Comment"> | boolean
    createdAt?: DateTimeFilter<"Comment"> | Date | string
    postId?: StringFilter<"Comment"> | string
  }

  export type WriterRunUpsertWithoutPostInput = {
    update: XOR<WriterRunUpdateWithoutPostInput, WriterRunUncheckedUpdateWithoutPostInput>
    create: XOR<WriterRunCreateWithoutPostInput, WriterRunUncheckedCreateWithoutPostInput>
    where?: WriterRunWhereInput
  }

  export type WriterRunUpdateToOneWithWhereWithoutPostInput = {
    where?: WriterRunWhereInput
    data: XOR<WriterRunUpdateWithoutPostInput, WriterRunUncheckedUpdateWithoutPostInput>
  }

  export type WriterRunUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WriterRunUncheckedUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    slot?: StringFieldUpdateOperationsInput | string
    trigger?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    step?: StringFieldUpdateOperationsInput | string
    state?: JsonNullValueInput | InputJsonValue
    attempts?: IntFieldUpdateOperationsInput | number
    requests?: IntFieldUpdateOperationsInput | number
    costUsd?: FloatFieldUpdateOperationsInput | number
    modelsUsed?: WriterRunUpdatemodelsUsedInput | string[]
    topicId?: NullableStringFieldUpdateOperationsInput | string | null
    topicName?: NullableStringFieldUpdateOperationsInput | string | null
    storyTitle?: NullableStringFieldUpdateOperationsInput | string | null
    storyAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    voice?: NullableStringFieldUpdateOperationsInput | string | null
    sources?: JsonNullValueInput | InputJsonValue
    warnings?: WriterRunUpdatewarningsInput | string[]
    note?: NullableStringFieldUpdateOperationsInput | string | null
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    firstPublishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PostDayUpsertWithWhereUniqueWithoutPostInput = {
    where: PostDayWhereUniqueInput
    update: XOR<PostDayUpdateWithoutPostInput, PostDayUncheckedUpdateWithoutPostInput>
    create: XOR<PostDayCreateWithoutPostInput, PostDayUncheckedCreateWithoutPostInput>
  }

  export type PostDayUpdateWithWhereUniqueWithoutPostInput = {
    where: PostDayWhereUniqueInput
    data: XOR<PostDayUpdateWithoutPostInput, PostDayUncheckedUpdateWithoutPostInput>
  }

  export type PostDayUpdateManyWithWhereWithoutPostInput = {
    where: PostDayScalarWhereInput
    data: XOR<PostDayUpdateManyMutationInput, PostDayUncheckedUpdateManyWithoutPostInput>
  }

  export type PostDayScalarWhereInput = {
    AND?: PostDayScalarWhereInput | PostDayScalarWhereInput[]
    OR?: PostDayScalarWhereInput[]
    NOT?: PostDayScalarWhereInput | PostDayScalarWhereInput[]
    postId?: StringFilter<"PostDay"> | string
    day?: DateTimeFilter<"PostDay"> | Date | string
    views?: IntFilter<"PostDay"> | number
  }

  export type PostCreateWithoutDaysInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    author: UserCreateNestedOneWithoutPostsInput
    comments?: CommentCreateNestedManyWithoutPostInput
    writerRun?: WriterRunCreateNestedOneWithoutPostInput
  }

  export type PostUncheckedCreateWithoutDaysInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId: string
    views?: number
    comments?: CommentUncheckedCreateNestedManyWithoutPostInput
    writerRun?: WriterRunUncheckedCreateNestedOneWithoutPostInput
  }

  export type PostCreateOrConnectWithoutDaysInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutDaysInput, PostUncheckedCreateWithoutDaysInput>
  }

  export type PostUpsertWithoutDaysInput = {
    update: XOR<PostUpdateWithoutDaysInput, PostUncheckedUpdateWithoutDaysInput>
    create: XOR<PostCreateWithoutDaysInput, PostUncheckedCreateWithoutDaysInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutDaysInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutDaysInput, PostUncheckedUpdateWithoutDaysInput>
  }

  export type PostUpdateWithoutDaysInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommentUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUpdateOneWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutDaysInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    comments?: CommentUncheckedUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUncheckedUpdateOneWithoutPostNestedInput
  }

  export type PostCreateWithoutCommentsInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    author: UserCreateNestedOneWithoutPostsInput
    writerRun?: WriterRunCreateNestedOneWithoutPostInput
    days?: PostDayCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutCommentsInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId: string
    views?: number
    writerRun?: WriterRunUncheckedCreateNestedOneWithoutPostInput
    days?: PostDayUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutCommentsInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCommentsInput, PostUncheckedCreateWithoutCommentsInput>
  }

  export type PostUpsertWithoutCommentsInput = {
    update: XOR<PostUpdateWithoutCommentsInput, PostUncheckedUpdateWithoutCommentsInput>
    create: XOR<PostCreateWithoutCommentsInput, PostUncheckedCreateWithoutCommentsInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutCommentsInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutCommentsInput, PostUncheckedUpdateWithoutCommentsInput>
  }

  export type PostUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    writerRun?: WriterRunUpdateOneWithoutPostNestedInput
    days?: PostDayUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    writerRun?: WriterRunUncheckedUpdateOneWithoutPostNestedInput
    days?: PostDayUncheckedUpdateManyWithoutPostNestedInput
  }

  export type UserCreateWithoutJobsInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuthorInput
  }

  export type UserUncheckedCreateWithoutJobsInput = {
    id?: string
    email: string
    password: string
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuthorInput
  }

  export type UserCreateOrConnectWithoutJobsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutJobsInput, UserUncheckedCreateWithoutJobsInput>
  }

  export type UserUpsertWithoutJobsInput = {
    update: XOR<UserUpdateWithoutJobsInput, UserUncheckedUpdateWithoutJobsInput>
    create: XOR<UserCreateWithoutJobsInput, UserUncheckedCreateWithoutJobsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutJobsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutJobsInput, UserUncheckedUpdateWithoutJobsInput>
  }

  export type UserUpdateWithoutJobsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuthorNestedInput
  }

  export type UserUncheckedUpdateWithoutJobsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuthorNestedInput
  }

  export type WriterSourceCreateWithoutTopicInput = {
    id?: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
    headlines?: WriterHeadlineCreateNestedManyWithoutSourceInput
  }

  export type WriterSourceUncheckedCreateWithoutTopicInput = {
    id?: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
    headlines?: WriterHeadlineUncheckedCreateNestedManyWithoutSourceInput
  }

  export type WriterSourceCreateOrConnectWithoutTopicInput = {
    where: WriterSourceWhereUniqueInput
    create: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput>
  }

  export type WriterSourceCreateManyTopicInputEnvelope = {
    data: WriterSourceCreateManyTopicInput | WriterSourceCreateManyTopicInput[]
    skipDuplicates?: boolean
  }

  export type WriterSourceUpsertWithWhereUniqueWithoutTopicInput = {
    where: WriterSourceWhereUniqueInput
    update: XOR<WriterSourceUpdateWithoutTopicInput, WriterSourceUncheckedUpdateWithoutTopicInput>
    create: XOR<WriterSourceCreateWithoutTopicInput, WriterSourceUncheckedCreateWithoutTopicInput>
  }

  export type WriterSourceUpdateWithWhereUniqueWithoutTopicInput = {
    where: WriterSourceWhereUniqueInput
    data: XOR<WriterSourceUpdateWithoutTopicInput, WriterSourceUncheckedUpdateWithoutTopicInput>
  }

  export type WriterSourceUpdateManyWithWhereWithoutTopicInput = {
    where: WriterSourceScalarWhereInput
    data: XOR<WriterSourceUpdateManyMutationInput, WriterSourceUncheckedUpdateManyWithoutTopicInput>
  }

  export type WriterSourceScalarWhereInput = {
    AND?: WriterSourceScalarWhereInput | WriterSourceScalarWhereInput[]
    OR?: WriterSourceScalarWhereInput[]
    NOT?: WriterSourceScalarWhereInput | WriterSourceScalarWhereInput[]
    id?: StringFilter<"WriterSource"> | string
    topicId?: StringFilter<"WriterSource"> | string
    name?: StringFilter<"WriterSource"> | string
    feedUrl?: StringFilter<"WriterSource"> | string
    enabled?: BoolFilter<"WriterSource"> | boolean
    lastOkAt?: DateTimeNullableFilter<"WriterSource"> | Date | string | null
    lastError?: StringNullableFilter<"WriterSource"> | string | null
    failures?: IntFilter<"WriterSource"> | number
  }

  export type WriterTopicCreateWithoutSourcesInput = {
    id?: string
    name: string
    postCategory: string
    enabled?: boolean
    searchSites?: WriterTopicCreatesearchSitesInput | string[]
    position?: number
  }

  export type WriterTopicUncheckedCreateWithoutSourcesInput = {
    id?: string
    name: string
    postCategory: string
    enabled?: boolean
    searchSites?: WriterTopicCreatesearchSitesInput | string[]
    position?: number
  }

  export type WriterTopicCreateOrConnectWithoutSourcesInput = {
    where: WriterTopicWhereUniqueInput
    create: XOR<WriterTopicCreateWithoutSourcesInput, WriterTopicUncheckedCreateWithoutSourcesInput>
  }

  export type WriterHeadlineCreateWithoutSourceInput = {
    id?: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
  }

  export type WriterHeadlineUncheckedCreateWithoutSourceInput = {
    id?: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
  }

  export type WriterHeadlineCreateOrConnectWithoutSourceInput = {
    where: WriterHeadlineWhereUniqueInput
    create: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput>
  }

  export type WriterHeadlineCreateManySourceInputEnvelope = {
    data: WriterHeadlineCreateManySourceInput | WriterHeadlineCreateManySourceInput[]
    skipDuplicates?: boolean
  }

  export type WriterTopicUpsertWithoutSourcesInput = {
    update: XOR<WriterTopicUpdateWithoutSourcesInput, WriterTopicUncheckedUpdateWithoutSourcesInput>
    create: XOR<WriterTopicCreateWithoutSourcesInput, WriterTopicUncheckedCreateWithoutSourcesInput>
    where?: WriterTopicWhereInput
  }

  export type WriterTopicUpdateToOneWithWhereWithoutSourcesInput = {
    where?: WriterTopicWhereInput
    data: XOR<WriterTopicUpdateWithoutSourcesInput, WriterTopicUncheckedUpdateWithoutSourcesInput>
  }

  export type WriterTopicUpdateWithoutSourcesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
  }

  export type WriterTopicUncheckedUpdateWithoutSourcesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    postCategory?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    searchSites?: WriterTopicUpdatesearchSitesInput | string[]
    position?: IntFieldUpdateOperationsInput | number
  }

  export type WriterHeadlineUpsertWithWhereUniqueWithoutSourceInput = {
    where: WriterHeadlineWhereUniqueInput
    update: XOR<WriterHeadlineUpdateWithoutSourceInput, WriterHeadlineUncheckedUpdateWithoutSourceInput>
    create: XOR<WriterHeadlineCreateWithoutSourceInput, WriterHeadlineUncheckedCreateWithoutSourceInput>
  }

  export type WriterHeadlineUpdateWithWhereUniqueWithoutSourceInput = {
    where: WriterHeadlineWhereUniqueInput
    data: XOR<WriterHeadlineUpdateWithoutSourceInput, WriterHeadlineUncheckedUpdateWithoutSourceInput>
  }

  export type WriterHeadlineUpdateManyWithWhereWithoutSourceInput = {
    where: WriterHeadlineScalarWhereInput
    data: XOR<WriterHeadlineUpdateManyMutationInput, WriterHeadlineUncheckedUpdateManyWithoutSourceInput>
  }

  export type WriterHeadlineScalarWhereInput = {
    AND?: WriterHeadlineScalarWhereInput | WriterHeadlineScalarWhereInput[]
    OR?: WriterHeadlineScalarWhereInput[]
    NOT?: WriterHeadlineScalarWhereInput | WriterHeadlineScalarWhereInput[]
    id?: StringFilter<"WriterHeadline"> | string
    sourceId?: StringFilter<"WriterHeadline"> | string
    url?: StringFilter<"WriterHeadline"> | string
    title?: StringFilter<"WriterHeadline"> | string
    summary?: StringFilter<"WriterHeadline"> | string
    fullText?: StringNullableFilter<"WriterHeadline"> | string | null
    publishedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
    collectedAt?: DateTimeFilter<"WriterHeadline"> | Date | string
  }

  export type WriterSourceCreateWithoutHeadlinesInput = {
    id?: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
    topic: WriterTopicCreateNestedOneWithoutSourcesInput
  }

  export type WriterSourceUncheckedCreateWithoutHeadlinesInput = {
    id?: string
    topicId: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
  }

  export type WriterSourceCreateOrConnectWithoutHeadlinesInput = {
    where: WriterSourceWhereUniqueInput
    create: XOR<WriterSourceCreateWithoutHeadlinesInput, WriterSourceUncheckedCreateWithoutHeadlinesInput>
  }

  export type WriterSourceUpsertWithoutHeadlinesInput = {
    update: XOR<WriterSourceUpdateWithoutHeadlinesInput, WriterSourceUncheckedUpdateWithoutHeadlinesInput>
    create: XOR<WriterSourceCreateWithoutHeadlinesInput, WriterSourceUncheckedCreateWithoutHeadlinesInput>
    where?: WriterSourceWhereInput
  }

  export type WriterSourceUpdateToOneWithWhereWithoutHeadlinesInput = {
    where?: WriterSourceWhereInput
    data: XOR<WriterSourceUpdateWithoutHeadlinesInput, WriterSourceUncheckedUpdateWithoutHeadlinesInput>
  }

  export type WriterSourceUpdateWithoutHeadlinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
    topic?: WriterTopicUpdateOneRequiredWithoutSourcesNestedInput
  }

  export type WriterSourceUncheckedUpdateWithoutHeadlinesInput = {
    id?: StringFieldUpdateOperationsInput | string
    topicId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
  }

  export type PostCreateWithoutWriterRunInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
    author: UserCreateNestedOneWithoutPostsInput
    comments?: CommentCreateNestedManyWithoutPostInput
    days?: PostDayCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutWriterRunInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    authorId: string
    views?: number
    comments?: CommentUncheckedCreateNestedManyWithoutPostInput
    days?: PostDayUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutWriterRunInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutWriterRunInput, PostUncheckedCreateWithoutWriterRunInput>
  }

  export type PostUpsertWithoutWriterRunInput = {
    update: XOR<PostUpdateWithoutWriterRunInput, PostUncheckedUpdateWithoutWriterRunInput>
    create: XOR<PostCreateWithoutWriterRunInput, PostUncheckedCreateWithoutWriterRunInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutWriterRunInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutWriterRunInput, PostUncheckedUpdateWithoutWriterRunInput>
  }

  export type PostUpdateWithoutWriterRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommentUpdateManyWithoutPostNestedInput
    days?: PostDayUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutWriterRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    authorId?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    comments?: CommentUncheckedUpdateManyWithoutPostNestedInput
    days?: PostDayUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostCreateManyAuthorInput = {
    id?: string
    title: string
    slug: string
    content: string
    excerpt?: string | null
    coverImage?: string | null
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    views?: number
  }

  export type JobCreateManyPostedByInput = {
    id?: string
    title: string
    slug: string
    company: string
    location: string
    type: string
    salary?: string | null
    description: string
    applyUrl: string
    category?: string | null
    published?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    comments?: CommentUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUpdateOneWithoutPostNestedInput
    days?: PostDayUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
    comments?: CommentUncheckedUpdateManyWithoutPostNestedInput
    writerRun?: WriterRunUncheckedUpdateOneWithoutPostNestedInput
    days?: PostDayUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    excerpt?: NullableStringFieldUpdateOperationsInput | string | null
    coverImage?: NullableStringFieldUpdateOperationsInput | string | null
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type JobUpdateWithoutPostedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobUncheckedUpdateWithoutPostedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobUncheckedUpdateManyWithoutPostedByInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    salary?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    applyUrl?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    published?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentCreateManyPostInput = {
    id?: string
    content: string
    name?: string | null
    email?: string | null
    isHidden?: boolean
    createdAt?: Date | string
  }

  export type PostDayCreateManyPostInput = {
    day: Date | string
    views?: number
  }

  export type CommentUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentUncheckedUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentUncheckedUpdateManyWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    isHidden?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostDayUpdateWithoutPostInput = {
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostDayUncheckedUpdateWithoutPostInput = {
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type PostDayUncheckedUpdateManyWithoutPostInput = {
    day?: DateTimeFieldUpdateOperationsInput | Date | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type WriterSourceCreateManyTopicInput = {
    id?: string
    name: string
    feedUrl: string
    enabled?: boolean
    lastOkAt?: Date | string | null
    lastError?: string | null
    failures?: number
  }

  export type WriterSourceUpdateWithoutTopicInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
    headlines?: WriterHeadlineUpdateManyWithoutSourceNestedInput
  }

  export type WriterSourceUncheckedUpdateWithoutTopicInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
    headlines?: WriterHeadlineUncheckedUpdateManyWithoutSourceNestedInput
  }

  export type WriterSourceUncheckedUpdateManyWithoutTopicInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    feedUrl?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    lastOkAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    failures?: IntFieldUpdateOperationsInput | number
  }

  export type WriterHeadlineCreateManySourceInput = {
    id?: string
    url: string
    title: string
    summary: string
    fullText?: string | null
    publishedAt: Date | string
    collectedAt?: Date | string
  }

  export type WriterHeadlineUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterHeadlineUncheckedUpdateWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WriterHeadlineUncheckedUpdateManyWithoutSourceInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: StringFieldUpdateOperationsInput | string
    fullText?: NullableStringFieldUpdateOperationsInput | string | null
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    collectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}