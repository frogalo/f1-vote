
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
 * Model Team
 * 
 */
export type Team = $Result.DefaultSelection<Prisma.$TeamPayload>
/**
 * Model Driver
 * 
 */
export type Driver = $Result.DefaultSelection<Prisma.$DriverPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Vote
 * 
 */
export type Vote = $Result.DefaultSelection<Prisma.$VotePayload>
/**
 * Model SeasonVote
 * 
 */
export type SeasonVote = $Result.DefaultSelection<Prisma.$SeasonVotePayload>
/**
 * Model Race
 * 
 */
export type Race = $Result.DefaultSelection<Prisma.$RacePayload>
/**
 * Model RaceExtraVote
 * 
 */
export type RaceExtraVote = $Result.DefaultSelection<Prisma.$RaceExtraVotePayload>
/**
 * Model RaceScore
 * 
 */
export type RaceScore = $Result.DefaultSelection<Prisma.$RaceScorePayload>
/**
 * Model PasswordResetToken
 * 
 */
export type PasswordResetToken = $Result.DefaultSelection<Prisma.$PasswordResetTokenPayload>
/**
 * Model Season
 * 
 */
export type Season = $Result.DefaultSelection<Prisma.$SeasonPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Teams
 * const teams = await prisma.team.findMany()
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
   * const prisma = new PrismaClient()
   * // Fetch zero or more Teams
   * const teams = await prisma.team.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.team`: Exposes CRUD operations for the **Team** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Teams
    * const teams = await prisma.team.findMany()
    * ```
    */
  get team(): Prisma.TeamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.driver`: Exposes CRUD operations for the **Driver** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Drivers
    * const drivers = await prisma.driver.findMany()
    * ```
    */
  get driver(): Prisma.DriverDelegate<ExtArgs, ClientOptions>;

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
   * `prisma.vote`: Exposes CRUD operations for the **Vote** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Votes
    * const votes = await prisma.vote.findMany()
    * ```
    */
  get vote(): Prisma.VoteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.seasonVote`: Exposes CRUD operations for the **SeasonVote** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SeasonVotes
    * const seasonVotes = await prisma.seasonVote.findMany()
    * ```
    */
  get seasonVote(): Prisma.SeasonVoteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.race`: Exposes CRUD operations for the **Race** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Races
    * const races = await prisma.race.findMany()
    * ```
    */
  get race(): Prisma.RaceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.raceExtraVote`: Exposes CRUD operations for the **RaceExtraVote** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RaceExtraVotes
    * const raceExtraVotes = await prisma.raceExtraVote.findMany()
    * ```
    */
  get raceExtraVote(): Prisma.RaceExtraVoteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.raceScore`: Exposes CRUD operations for the **RaceScore** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RaceScores
    * const raceScores = await prisma.raceScore.findMany()
    * ```
    */
  get raceScore(): Prisma.RaceScoreDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.passwordResetToken`: Exposes CRUD operations for the **PasswordResetToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PasswordResetTokens
    * const passwordResetTokens = await prisma.passwordResetToken.findMany()
    * ```
    */
  get passwordResetToken(): Prisma.PasswordResetTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.season`: Exposes CRUD operations for the **Season** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Seasons
    * const seasons = await prisma.season.findMany()
    * ```
    */
  get season(): Prisma.SeasonDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 7.4.0
   * Query Engine version: ab56fe763f921d033a6c195e7ddeb3e255bdbb57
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
      (Without<T, U> & U) | (Without<U, T> & T)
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
    Team: 'Team',
    Driver: 'Driver',
    User: 'User',
    Vote: 'Vote',
    SeasonVote: 'SeasonVote',
    Race: 'Race',
    RaceExtraVote: 'RaceExtraVote',
    RaceScore: 'RaceScore',
    PasswordResetToken: 'PasswordResetToken',
    Season: 'Season'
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
      modelProps: "team" | "driver" | "user" | "vote" | "seasonVote" | "race" | "raceExtraVote" | "raceScore" | "passwordResetToken" | "season"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Team: {
        payload: Prisma.$TeamPayload<ExtArgs>
        fields: Prisma.TeamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findFirst: {
            args: Prisma.TeamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          findMany: {
            args: Prisma.TeamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          create: {
            args: Prisma.TeamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          createMany: {
            args: Prisma.TeamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          delete: {
            args: Prisma.TeamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          update: {
            args: Prisma.TeamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          deleteMany: {
            args: Prisma.TeamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TeamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>[]
          }
          upsert: {
            args: Prisma.TeamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeamPayload>
          }
          aggregate: {
            args: Prisma.TeamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeam>
          }
          groupBy: {
            args: Prisma.TeamGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeamGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeamCountArgs<ExtArgs>
            result: $Utils.Optional<TeamCountAggregateOutputType> | number
          }
        }
      }
      Driver: {
        payload: Prisma.$DriverPayload<ExtArgs>
        fields: Prisma.DriverFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DriverFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DriverFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          findFirst: {
            args: Prisma.DriverFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DriverFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          findMany: {
            args: Prisma.DriverFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          create: {
            args: Prisma.DriverCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          createMany: {
            args: Prisma.DriverCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DriverCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          delete: {
            args: Prisma.DriverDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          update: {
            args: Prisma.DriverUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          deleteMany: {
            args: Prisma.DriverDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DriverUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DriverUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          upsert: {
            args: Prisma.DriverUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          aggregate: {
            args: Prisma.DriverAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDriver>
          }
          groupBy: {
            args: Prisma.DriverGroupByArgs<ExtArgs>
            result: $Utils.Optional<DriverGroupByOutputType>[]
          }
          count: {
            args: Prisma.DriverCountArgs<ExtArgs>
            result: $Utils.Optional<DriverCountAggregateOutputType> | number
          }
        }
      }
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
      Vote: {
        payload: Prisma.$VotePayload<ExtArgs>
        fields: Prisma.VoteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VoteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VoteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          findFirst: {
            args: Prisma.VoteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VoteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          findMany: {
            args: Prisma.VoteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>[]
          }
          create: {
            args: Prisma.VoteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          createMany: {
            args: Prisma.VoteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VoteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>[]
          }
          delete: {
            args: Prisma.VoteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          update: {
            args: Prisma.VoteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          deleteMany: {
            args: Prisma.VoteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VoteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VoteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>[]
          }
          upsert: {
            args: Prisma.VoteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotePayload>
          }
          aggregate: {
            args: Prisma.VoteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVote>
          }
          groupBy: {
            args: Prisma.VoteGroupByArgs<ExtArgs>
            result: $Utils.Optional<VoteGroupByOutputType>[]
          }
          count: {
            args: Prisma.VoteCountArgs<ExtArgs>
            result: $Utils.Optional<VoteCountAggregateOutputType> | number
          }
        }
      }
      SeasonVote: {
        payload: Prisma.$SeasonVotePayload<ExtArgs>
        fields: Prisma.SeasonVoteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SeasonVoteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SeasonVoteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          findFirst: {
            args: Prisma.SeasonVoteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SeasonVoteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          findMany: {
            args: Prisma.SeasonVoteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>[]
          }
          create: {
            args: Prisma.SeasonVoteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          createMany: {
            args: Prisma.SeasonVoteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SeasonVoteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>[]
          }
          delete: {
            args: Prisma.SeasonVoteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          update: {
            args: Prisma.SeasonVoteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          deleteMany: {
            args: Prisma.SeasonVoteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SeasonVoteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SeasonVoteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>[]
          }
          upsert: {
            args: Prisma.SeasonVoteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonVotePayload>
          }
          aggregate: {
            args: Prisma.SeasonVoteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSeasonVote>
          }
          groupBy: {
            args: Prisma.SeasonVoteGroupByArgs<ExtArgs>
            result: $Utils.Optional<SeasonVoteGroupByOutputType>[]
          }
          count: {
            args: Prisma.SeasonVoteCountArgs<ExtArgs>
            result: $Utils.Optional<SeasonVoteCountAggregateOutputType> | number
          }
        }
      }
      Race: {
        payload: Prisma.$RacePayload<ExtArgs>
        fields: Prisma.RaceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RaceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RaceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          findFirst: {
            args: Prisma.RaceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RaceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          findMany: {
            args: Prisma.RaceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          create: {
            args: Prisma.RaceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          createMany: {
            args: Prisma.RaceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RaceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          delete: {
            args: Prisma.RaceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          update: {
            args: Prisma.RaceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          deleteMany: {
            args: Prisma.RaceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RaceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RaceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          upsert: {
            args: Prisma.RaceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          aggregate: {
            args: Prisma.RaceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRace>
          }
          groupBy: {
            args: Prisma.RaceGroupByArgs<ExtArgs>
            result: $Utils.Optional<RaceGroupByOutputType>[]
          }
          count: {
            args: Prisma.RaceCountArgs<ExtArgs>
            result: $Utils.Optional<RaceCountAggregateOutputType> | number
          }
        }
      }
      RaceExtraVote: {
        payload: Prisma.$RaceExtraVotePayload<ExtArgs>
        fields: Prisma.RaceExtraVoteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RaceExtraVoteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RaceExtraVoteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          findFirst: {
            args: Prisma.RaceExtraVoteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RaceExtraVoteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          findMany: {
            args: Prisma.RaceExtraVoteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>[]
          }
          create: {
            args: Prisma.RaceExtraVoteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          createMany: {
            args: Prisma.RaceExtraVoteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RaceExtraVoteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>[]
          }
          delete: {
            args: Prisma.RaceExtraVoteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          update: {
            args: Prisma.RaceExtraVoteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          deleteMany: {
            args: Prisma.RaceExtraVoteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RaceExtraVoteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RaceExtraVoteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>[]
          }
          upsert: {
            args: Prisma.RaceExtraVoteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceExtraVotePayload>
          }
          aggregate: {
            args: Prisma.RaceExtraVoteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRaceExtraVote>
          }
          groupBy: {
            args: Prisma.RaceExtraVoteGroupByArgs<ExtArgs>
            result: $Utils.Optional<RaceExtraVoteGroupByOutputType>[]
          }
          count: {
            args: Prisma.RaceExtraVoteCountArgs<ExtArgs>
            result: $Utils.Optional<RaceExtraVoteCountAggregateOutputType> | number
          }
        }
      }
      RaceScore: {
        payload: Prisma.$RaceScorePayload<ExtArgs>
        fields: Prisma.RaceScoreFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RaceScoreFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RaceScoreFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          findFirst: {
            args: Prisma.RaceScoreFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RaceScoreFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          findMany: {
            args: Prisma.RaceScoreFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>[]
          }
          create: {
            args: Prisma.RaceScoreCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          createMany: {
            args: Prisma.RaceScoreCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RaceScoreCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>[]
          }
          delete: {
            args: Prisma.RaceScoreDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          update: {
            args: Prisma.RaceScoreUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          deleteMany: {
            args: Prisma.RaceScoreDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RaceScoreUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RaceScoreUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>[]
          }
          upsert: {
            args: Prisma.RaceScoreUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RaceScorePayload>
          }
          aggregate: {
            args: Prisma.RaceScoreAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRaceScore>
          }
          groupBy: {
            args: Prisma.RaceScoreGroupByArgs<ExtArgs>
            result: $Utils.Optional<RaceScoreGroupByOutputType>[]
          }
          count: {
            args: Prisma.RaceScoreCountArgs<ExtArgs>
            result: $Utils.Optional<RaceScoreCountAggregateOutputType> | number
          }
        }
      }
      PasswordResetToken: {
        payload: Prisma.$PasswordResetTokenPayload<ExtArgs>
        fields: Prisma.PasswordResetTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PasswordResetTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findFirst: {
            args: Prisma.PasswordResetTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findMany: {
            args: Prisma.PasswordResetTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          create: {
            args: Prisma.PasswordResetTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          createMany: {
            args: Prisma.PasswordResetTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          delete: {
            args: Prisma.PasswordResetTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          update: {
            args: Prisma.PasswordResetTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          deleteMany: {
            args: Prisma.PasswordResetTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PasswordResetTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          upsert: {
            args: Prisma.PasswordResetTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          aggregate: {
            args: Prisma.PasswordResetTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePasswordResetToken>
          }
          groupBy: {
            args: Prisma.PasswordResetTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.PasswordResetTokenCountArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenCountAggregateOutputType> | number
          }
        }
      }
      Season: {
        payload: Prisma.$SeasonPayload<ExtArgs>
        fields: Prisma.SeasonFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SeasonFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SeasonFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          findFirst: {
            args: Prisma.SeasonFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SeasonFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          findMany: {
            args: Prisma.SeasonFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>[]
          }
          create: {
            args: Prisma.SeasonCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          createMany: {
            args: Prisma.SeasonCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SeasonCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>[]
          }
          delete: {
            args: Prisma.SeasonDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          update: {
            args: Prisma.SeasonUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          deleteMany: {
            args: Prisma.SeasonDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SeasonUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SeasonUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>[]
          }
          upsert: {
            args: Prisma.SeasonUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SeasonPayload>
          }
          aggregate: {
            args: Prisma.SeasonAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSeason>
          }
          groupBy: {
            args: Prisma.SeasonGroupByArgs<ExtArgs>
            result: $Utils.Optional<SeasonGroupByOutputType>[]
          }
          count: {
            args: Prisma.SeasonCountArgs<ExtArgs>
            result: $Utils.Optional<SeasonCountAggregateOutputType> | number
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
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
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
    team?: TeamOmit
    driver?: DriverOmit
    user?: UserOmit
    vote?: VoteOmit
    seasonVote?: SeasonVoteOmit
    race?: RaceOmit
    raceExtraVote?: RaceExtraVoteOmit
    raceScore?: RaceScoreOmit
    passwordResetToken?: PasswordResetTokenOmit
    season?: SeasonOmit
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
   * Count Type TeamCountOutputType
   */

  export type TeamCountOutputType = {
    users: number
    fastestPitstopUsers: number
    drivers: number
  }

  export type TeamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | TeamCountOutputTypeCountUsersArgs
    fastestPitstopUsers?: boolean | TeamCountOutputTypeCountFastestPitstopUsersArgs
    drivers?: boolean | TeamCountOutputTypeCountDriversArgs
  }

  // Custom InputTypes
  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamCountOutputType
     */
    select?: TeamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountFastestPitstopUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * TeamCountOutputType without action
   */
  export type TeamCountOutputTypeCountDriversArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DriverWhereInput
  }


  /**
   * Count Type DriverCountOutputType
   */

  export type DriverCountOutputType = {
    votes: number
    seasonVotes: number
    favorited: number
    fastestLapUsers: number
    mostDotdUsers: number
  }

  export type DriverCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votes?: boolean | DriverCountOutputTypeCountVotesArgs
    seasonVotes?: boolean | DriverCountOutputTypeCountSeasonVotesArgs
    favorited?: boolean | DriverCountOutputTypeCountFavoritedArgs
    fastestLapUsers?: boolean | DriverCountOutputTypeCountFastestLapUsersArgs
    mostDotdUsers?: boolean | DriverCountOutputTypeCountMostDotdUsersArgs
  }

  // Custom InputTypes
  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverCountOutputType
     */
    select?: DriverCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountSeasonVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeasonVoteWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountFavoritedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountFastestLapUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountMostDotdUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    votes: number
    seasonVotes: number
    raceScores: number
    raceExtraVotes: number
    passwordResetTokens: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votes?: boolean | UserCountOutputTypeCountVotesArgs
    seasonVotes?: boolean | UserCountOutputTypeCountSeasonVotesArgs
    raceScores?: boolean | UserCountOutputTypeCountRaceScoresArgs
    raceExtraVotes?: boolean | UserCountOutputTypeCountRaceExtraVotesArgs
    passwordResetTokens?: boolean | UserCountOutputTypeCountPasswordResetTokensArgs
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
  export type UserCountOutputTypeCountVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSeasonVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeasonVoteWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRaceScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceScoreWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRaceExtraVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceExtraVoteWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPasswordResetTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
  }


  /**
   * Count Type RaceCountOutputType
   */

  export type RaceCountOutputType = {
    scores: number
    extraVotes: number
  }

  export type RaceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scores?: boolean | RaceCountOutputTypeCountScoresArgs
    extraVotes?: boolean | RaceCountOutputTypeCountExtraVotesArgs
  }

  // Custom InputTypes
  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceCountOutputType
     */
    select?: RaceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeCountScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceScoreWhereInput
  }

  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeCountExtraVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceExtraVoteWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Team
   */

  export type AggregateTeam = {
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  export type TeamMinAggregateOutputType = {
    id: string | null
    name: string | null
    color: string | null
  }

  export type TeamMaxAggregateOutputType = {
    id: string | null
    name: string | null
    color: string | null
  }

  export type TeamCountAggregateOutputType = {
    id: number
    name: number
    color: number
    _all: number
  }


  export type TeamMinAggregateInputType = {
    id?: true
    name?: true
    color?: true
  }

  export type TeamMaxAggregateInputType = {
    id?: true
    name?: true
    color?: true
  }

  export type TeamCountAggregateInputType = {
    id?: true
    name?: true
    color?: true
    _all?: true
  }

  export type TeamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Team to aggregate.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Teams
    **/
    _count?: true | TeamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeamMaxAggregateInputType
  }

  export type GetTeamAggregateType<T extends TeamAggregateArgs> = {
        [P in keyof T & keyof AggregateTeam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeam[P]>
      : GetScalarType<T[P], AggregateTeam[P]>
  }




  export type TeamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeamWhereInput
    orderBy?: TeamOrderByWithAggregationInput | TeamOrderByWithAggregationInput[]
    by: TeamScalarFieldEnum[] | TeamScalarFieldEnum
    having?: TeamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeamCountAggregateInputType | true
    _min?: TeamMinAggregateInputType
    _max?: TeamMaxAggregateInputType
  }

  export type TeamGroupByOutputType = {
    id: string
    name: string
    color: string | null
    _count: TeamCountAggregateOutputType | null
    _min: TeamMinAggregateOutputType | null
    _max: TeamMaxAggregateOutputType | null
  }

  type GetTeamGroupByPayload<T extends TeamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeamGroupByOutputType[P]>
            : GetScalarType<T[P], TeamGroupByOutputType[P]>
        }
      >
    >


  export type TeamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    color?: boolean
    users?: boolean | Team$usersArgs<ExtArgs>
    fastestPitstopUsers?: boolean | Team$fastestPitstopUsersArgs<ExtArgs>
    drivers?: boolean | Team$driversArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["team"]>

  export type TeamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    color?: boolean
  }, ExtArgs["result"]["team"]>

  export type TeamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    color?: boolean
  }, ExtArgs["result"]["team"]>

  export type TeamSelectScalar = {
    id?: boolean
    name?: boolean
    color?: boolean
  }

  export type TeamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "color", ExtArgs["result"]["team"]>
  export type TeamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Team$usersArgs<ExtArgs>
    fastestPitstopUsers?: boolean | Team$fastestPitstopUsersArgs<ExtArgs>
    drivers?: boolean | Team$driversArgs<ExtArgs>
    _count?: boolean | TeamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TeamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TeamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TeamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Team"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
      fastestPitstopUsers: Prisma.$UserPayload<ExtArgs>[]
      drivers: Prisma.$DriverPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      color: string | null
    }, ExtArgs["result"]["team"]>
    composites: {}
  }

  type TeamGetPayload<S extends boolean | null | undefined | TeamDefaultArgs> = $Result.GetResult<Prisma.$TeamPayload, S>

  type TeamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TeamCountAggregateInputType | true
    }

  export interface TeamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Team'], meta: { name: 'Team' } }
    /**
     * Find zero or one Team that matches the filter.
     * @param {TeamFindUniqueArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamFindUniqueArgs>(args: SelectSubset<T, TeamFindUniqueArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Team that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamFindUniqueOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamFindUniqueOrThrowArgs>(args: SelectSubset<T, TeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamFindFirstArgs>(args?: SelectSubset<T, TeamFindFirstArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Team that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamFindFirstOrThrowArgs>(args?: SelectSubset<T, TeamFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Teams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teams
     * const teams = await prisma.team.findMany()
     * 
     * // Get first 10 Teams
     * const teams = await prisma.team.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teamWithIdOnly = await prisma.team.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeamFindManyArgs>(args?: SelectSubset<T, TeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Team.
     * @param {TeamCreateArgs} args - Arguments to create a Team.
     * @example
     * // Create one Team
     * const Team = await prisma.team.create({
     *   data: {
     *     // ... data to create a Team
     *   }
     * })
     * 
     */
    create<T extends TeamCreateArgs>(args: SelectSubset<T, TeamCreateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Teams.
     * @param {TeamCreateManyArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeamCreateManyArgs>(args?: SelectSubset<T, TeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Teams and returns the data saved in the database.
     * @param {TeamCreateManyAndReturnArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeamCreateManyAndReturnArgs>(args?: SelectSubset<T, TeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Team.
     * @param {TeamDeleteArgs} args - Arguments to delete one Team.
     * @example
     * // Delete one Team
     * const Team = await prisma.team.delete({
     *   where: {
     *     // ... filter to delete one Team
     *   }
     * })
     * 
     */
    delete<T extends TeamDeleteArgs>(args: SelectSubset<T, TeamDeleteArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Team.
     * @param {TeamUpdateArgs} args - Arguments to update one Team.
     * @example
     * // Update one Team
     * const team = await prisma.team.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeamUpdateArgs>(args: SelectSubset<T, TeamUpdateArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Teams.
     * @param {TeamDeleteManyArgs} args - Arguments to filter Teams to delete.
     * @example
     * // Delete a few Teams
     * const { count } = await prisma.team.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeamDeleteManyArgs>(args?: SelectSubset<T, TeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeamUpdateManyArgs>(args: SelectSubset<T, TeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teams and returns the data updated in the database.
     * @param {TeamUpdateManyAndReturnArgs} args - Arguments to update many Teams.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamUpdateManyAndReturnArgs>(args: SelectSubset<T, TeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Team.
     * @param {TeamUpsertArgs} args - Arguments to update or create a Team.
     * @example
     * // Update or create a Team
     * const team = await prisma.team.upsert({
     *   create: {
     *     // ... data to create a Team
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Team we want to update
     *   }
     * })
     */
    upsert<T extends TeamUpsertArgs>(args: SelectSubset<T, TeamUpsertArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamCountArgs} args - Arguments to filter Teams to count.
     * @example
     * // Count the number of Teams
     * const count = await prisma.team.count({
     *   where: {
     *     // ... the filter for the Teams we want to count
     *   }
     * })
    **/
    count<T extends TeamCountArgs>(
      args?: Subset<T, TeamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamAggregateArgs>(args: Subset<T, TeamAggregateArgs>): Prisma.PrismaPromise<GetTeamAggregateType<T>>

    /**
     * Group by Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamGroupByArgs} args - Group by arguments.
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
      T extends TeamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeamGroupByArgs['orderBy'] }
        : { orderBy?: TeamGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Team model
   */
  readonly fields: TeamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Team.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Team$usersArgs<ExtArgs> = {}>(args?: Subset<T, Team$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fastestPitstopUsers<T extends Team$fastestPitstopUsersArgs<ExtArgs> = {}>(args?: Subset<T, Team$fastestPitstopUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    drivers<T extends Team$driversArgs<ExtArgs> = {}>(args?: Subset<T, Team$driversArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Team model
   */
  interface TeamFieldRefs {
    readonly id: FieldRef<"Team", 'String'>
    readonly name: FieldRef<"Team", 'String'>
    readonly color: FieldRef<"Team", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Team findUnique
   */
  export type TeamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findUniqueOrThrow
   */
  export type TeamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team findFirst
   */
  export type TeamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findFirstOrThrow
   */
  export type TeamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Team to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teams.
     */
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team findMany
   */
  export type TeamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter, which Teams to fetch.
     */
    where?: TeamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teams to fetch.
     */
    orderBy?: TeamOrderByWithRelationInput | TeamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Teams.
     */
    cursor?: TeamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teams.
     */
    skip?: number
    distinct?: TeamScalarFieldEnum | TeamScalarFieldEnum[]
  }

  /**
   * Team create
   */
  export type TeamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to create a Team.
     */
    data: XOR<TeamCreateInput, TeamUncheckedCreateInput>
  }

  /**
   * Team createMany
   */
  export type TeamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Team createManyAndReturn
   */
  export type TeamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to create many Teams.
     */
    data: TeamCreateManyInput | TeamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Team update
   */
  export type TeamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The data needed to update a Team.
     */
    data: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
    /**
     * Choose, which Team to update.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team updateMany
   */
  export type TeamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
  }

  /**
   * Team updateManyAndReturn
   */
  export type TeamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * The data used to update Teams.
     */
    data: XOR<TeamUpdateManyMutationInput, TeamUncheckedUpdateManyInput>
    /**
     * Filter which Teams to update
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to update.
     */
    limit?: number
  }

  /**
   * Team upsert
   */
  export type TeamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * The filter to search for the Team to update in case it exists.
     */
    where: TeamWhereUniqueInput
    /**
     * In case the Team found by the `where` argument doesn't exist, create a new Team with this data.
     */
    create: XOR<TeamCreateInput, TeamUncheckedCreateInput>
    /**
     * In case the Team was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeamUpdateInput, TeamUncheckedUpdateInput>
  }

  /**
   * Team delete
   */
  export type TeamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    /**
     * Filter which Team to delete.
     */
    where: TeamWhereUniqueInput
  }

  /**
   * Team deleteMany
   */
  export type TeamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Teams to delete
     */
    where?: TeamWhereInput
    /**
     * Limit how many Teams to delete.
     */
    limit?: number
  }

  /**
   * Team.users
   */
  export type Team$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Team.fastestPitstopUsers
   */
  export type Team$fastestPitstopUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Team.drivers
   */
  export type Team$driversArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    where?: DriverWhereInput
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    cursor?: DriverWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Team without action
   */
  export type TeamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
  }


  /**
   * Model Driver
   */

  export type AggregateDriver = {
    _count: DriverCountAggregateOutputType | null
    _avg: DriverAvgAggregateOutputType | null
    _sum: DriverSumAggregateOutputType | null
    _min: DriverMinAggregateOutputType | null
    _max: DriverMaxAggregateOutputType | null
  }

  export type DriverAvgAggregateOutputType = {
    number: number | null
  }

  export type DriverSumAggregateOutputType = {
    number: number | null
  }

  export type DriverMinAggregateOutputType = {
    slug: string | null
    name: string | null
    number: number | null
    country: string | null
    active: boolean | null
    activeSeason: boolean | null
    teamId: string | null
    color: string | null
  }

  export type DriverMaxAggregateOutputType = {
    slug: string | null
    name: string | null
    number: number | null
    country: string | null
    active: boolean | null
    activeSeason: boolean | null
    teamId: string | null
    color: string | null
  }

  export type DriverCountAggregateOutputType = {
    slug: number
    name: number
    number: number
    country: number
    active: number
    activeSeason: number
    teamId: number
    color: number
    _all: number
  }


  export type DriverAvgAggregateInputType = {
    number?: true
  }

  export type DriverSumAggregateInputType = {
    number?: true
  }

  export type DriverMinAggregateInputType = {
    slug?: true
    name?: true
    number?: true
    country?: true
    active?: true
    activeSeason?: true
    teamId?: true
    color?: true
  }

  export type DriverMaxAggregateInputType = {
    slug?: true
    name?: true
    number?: true
    country?: true
    active?: true
    activeSeason?: true
    teamId?: true
    color?: true
  }

  export type DriverCountAggregateInputType = {
    slug?: true
    name?: true
    number?: true
    country?: true
    active?: true
    activeSeason?: true
    teamId?: true
    color?: true
    _all?: true
  }

  export type DriverAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Driver to aggregate.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Drivers
    **/
    _count?: true | DriverCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DriverAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DriverSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DriverMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DriverMaxAggregateInputType
  }

  export type GetDriverAggregateType<T extends DriverAggregateArgs> = {
        [P in keyof T & keyof AggregateDriver]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDriver[P]>
      : GetScalarType<T[P], AggregateDriver[P]>
  }




  export type DriverGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DriverWhereInput
    orderBy?: DriverOrderByWithAggregationInput | DriverOrderByWithAggregationInput[]
    by: DriverScalarFieldEnum[] | DriverScalarFieldEnum
    having?: DriverScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DriverCountAggregateInputType | true
    _avg?: DriverAvgAggregateInputType
    _sum?: DriverSumAggregateInputType
    _min?: DriverMinAggregateInputType
    _max?: DriverMaxAggregateInputType
  }

  export type DriverGroupByOutputType = {
    slug: string
    name: string
    number: number
    country: string | null
    active: boolean
    activeSeason: boolean
    teamId: string
    color: string | null
    _count: DriverCountAggregateOutputType | null
    _avg: DriverAvgAggregateOutputType | null
    _sum: DriverSumAggregateOutputType | null
    _min: DriverMinAggregateOutputType | null
    _max: DriverMaxAggregateOutputType | null
  }

  type GetDriverGroupByPayload<T extends DriverGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DriverGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DriverGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DriverGroupByOutputType[P]>
            : GetScalarType<T[P], DriverGroupByOutputType[P]>
        }
      >
    >


  export type DriverSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    slug?: boolean
    name?: boolean
    number?: boolean
    country?: boolean
    active?: boolean
    activeSeason?: boolean
    teamId?: boolean
    color?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
    votes?: boolean | Driver$votesArgs<ExtArgs>
    seasonVotes?: boolean | Driver$seasonVotesArgs<ExtArgs>
    favorited?: boolean | Driver$favoritedArgs<ExtArgs>
    fastestLapUsers?: boolean | Driver$fastestLapUsersArgs<ExtArgs>
    mostDotdUsers?: boolean | Driver$mostDotdUsersArgs<ExtArgs>
    _count?: boolean | DriverCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    slug?: boolean
    name?: boolean
    number?: boolean
    country?: boolean
    active?: boolean
    activeSeason?: boolean
    teamId?: boolean
    color?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    slug?: boolean
    name?: boolean
    number?: boolean
    country?: boolean
    active?: boolean
    activeSeason?: boolean
    teamId?: boolean
    color?: boolean
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectScalar = {
    slug?: boolean
    name?: boolean
    number?: boolean
    country?: boolean
    active?: boolean
    activeSeason?: boolean
    teamId?: boolean
    color?: boolean
  }

  export type DriverOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"slug" | "name" | "number" | "country" | "active" | "activeSeason" | "teamId" | "color", ExtArgs["result"]["driver"]>
  export type DriverInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
    votes?: boolean | Driver$votesArgs<ExtArgs>
    seasonVotes?: boolean | Driver$seasonVotesArgs<ExtArgs>
    favorited?: boolean | Driver$favoritedArgs<ExtArgs>
    fastestLapUsers?: boolean | Driver$fastestLapUsersArgs<ExtArgs>
    mostDotdUsers?: boolean | Driver$mostDotdUsersArgs<ExtArgs>
    _count?: boolean | DriverCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DriverIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }
  export type DriverIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | TeamDefaultArgs<ExtArgs>
  }

  export type $DriverPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Driver"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs>
      votes: Prisma.$VotePayload<ExtArgs>[]
      seasonVotes: Prisma.$SeasonVotePayload<ExtArgs>[]
      favorited: Prisma.$UserPayload<ExtArgs>[]
      fastestLapUsers: Prisma.$UserPayload<ExtArgs>[]
      mostDotdUsers: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      slug: string
      name: string
      number: number
      country: string | null
      active: boolean
      activeSeason: boolean
      teamId: string
      color: string | null
    }, ExtArgs["result"]["driver"]>
    composites: {}
  }

  type DriverGetPayload<S extends boolean | null | undefined | DriverDefaultArgs> = $Result.GetResult<Prisma.$DriverPayload, S>

  type DriverCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DriverFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DriverCountAggregateInputType | true
    }

  export interface DriverDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Driver'], meta: { name: 'Driver' } }
    /**
     * Find zero or one Driver that matches the filter.
     * @param {DriverFindUniqueArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DriverFindUniqueArgs>(args: SelectSubset<T, DriverFindUniqueArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Driver that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DriverFindUniqueOrThrowArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DriverFindUniqueOrThrowArgs>(args: SelectSubset<T, DriverFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Driver that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindFirstArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DriverFindFirstArgs>(args?: SelectSubset<T, DriverFindFirstArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Driver that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindFirstOrThrowArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DriverFindFirstOrThrowArgs>(args?: SelectSubset<T, DriverFindFirstOrThrowArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Drivers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Drivers
     * const drivers = await prisma.driver.findMany()
     * 
     * // Get first 10 Drivers
     * const drivers = await prisma.driver.findMany({ take: 10 })
     * 
     * // Only select the `slug`
     * const driverWithSlugOnly = await prisma.driver.findMany({ select: { slug: true } })
     * 
     */
    findMany<T extends DriverFindManyArgs>(args?: SelectSubset<T, DriverFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Driver.
     * @param {DriverCreateArgs} args - Arguments to create a Driver.
     * @example
     * // Create one Driver
     * const Driver = await prisma.driver.create({
     *   data: {
     *     // ... data to create a Driver
     *   }
     * })
     * 
     */
    create<T extends DriverCreateArgs>(args: SelectSubset<T, DriverCreateArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Drivers.
     * @param {DriverCreateManyArgs} args - Arguments to create many Drivers.
     * @example
     * // Create many Drivers
     * const driver = await prisma.driver.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DriverCreateManyArgs>(args?: SelectSubset<T, DriverCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Drivers and returns the data saved in the database.
     * @param {DriverCreateManyAndReturnArgs} args - Arguments to create many Drivers.
     * @example
     * // Create many Drivers
     * const driver = await prisma.driver.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Drivers and only return the `slug`
     * const driverWithSlugOnly = await prisma.driver.createManyAndReturn({
     *   select: { slug: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DriverCreateManyAndReturnArgs>(args?: SelectSubset<T, DriverCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Driver.
     * @param {DriverDeleteArgs} args - Arguments to delete one Driver.
     * @example
     * // Delete one Driver
     * const Driver = await prisma.driver.delete({
     *   where: {
     *     // ... filter to delete one Driver
     *   }
     * })
     * 
     */
    delete<T extends DriverDeleteArgs>(args: SelectSubset<T, DriverDeleteArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Driver.
     * @param {DriverUpdateArgs} args - Arguments to update one Driver.
     * @example
     * // Update one Driver
     * const driver = await prisma.driver.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DriverUpdateArgs>(args: SelectSubset<T, DriverUpdateArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Drivers.
     * @param {DriverDeleteManyArgs} args - Arguments to filter Drivers to delete.
     * @example
     * // Delete a few Drivers
     * const { count } = await prisma.driver.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DriverDeleteManyArgs>(args?: SelectSubset<T, DriverDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drivers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Drivers
     * const driver = await prisma.driver.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DriverUpdateManyArgs>(args: SelectSubset<T, DriverUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drivers and returns the data updated in the database.
     * @param {DriverUpdateManyAndReturnArgs} args - Arguments to update many Drivers.
     * @example
     * // Update many Drivers
     * const driver = await prisma.driver.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Drivers and only return the `slug`
     * const driverWithSlugOnly = await prisma.driver.updateManyAndReturn({
     *   select: { slug: true },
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
    updateManyAndReturn<T extends DriverUpdateManyAndReturnArgs>(args: SelectSubset<T, DriverUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Driver.
     * @param {DriverUpsertArgs} args - Arguments to update or create a Driver.
     * @example
     * // Update or create a Driver
     * const driver = await prisma.driver.upsert({
     *   create: {
     *     // ... data to create a Driver
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Driver we want to update
     *   }
     * })
     */
    upsert<T extends DriverUpsertArgs>(args: SelectSubset<T, DriverUpsertArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Drivers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverCountArgs} args - Arguments to filter Drivers to count.
     * @example
     * // Count the number of Drivers
     * const count = await prisma.driver.count({
     *   where: {
     *     // ... the filter for the Drivers we want to count
     *   }
     * })
    **/
    count<T extends DriverCountArgs>(
      args?: Subset<T, DriverCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DriverCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Driver.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DriverAggregateArgs>(args: Subset<T, DriverAggregateArgs>): Prisma.PrismaPromise<GetDriverAggregateType<T>>

    /**
     * Group by Driver.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverGroupByArgs} args - Group by arguments.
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
      T extends DriverGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DriverGroupByArgs['orderBy'] }
        : { orderBy?: DriverGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DriverGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDriverGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Driver model
   */
  readonly fields: DriverFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Driver.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DriverClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    team<T extends TeamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TeamDefaultArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    votes<T extends Driver$votesArgs<ExtArgs> = {}>(args?: Subset<T, Driver$votesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    seasonVotes<T extends Driver$seasonVotesArgs<ExtArgs> = {}>(args?: Subset<T, Driver$seasonVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    favorited<T extends Driver$favoritedArgs<ExtArgs> = {}>(args?: Subset<T, Driver$favoritedArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fastestLapUsers<T extends Driver$fastestLapUsersArgs<ExtArgs> = {}>(args?: Subset<T, Driver$fastestLapUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    mostDotdUsers<T extends Driver$mostDotdUsersArgs<ExtArgs> = {}>(args?: Subset<T, Driver$mostDotdUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Driver model
   */
  interface DriverFieldRefs {
    readonly slug: FieldRef<"Driver", 'String'>
    readonly name: FieldRef<"Driver", 'String'>
    readonly number: FieldRef<"Driver", 'Int'>
    readonly country: FieldRef<"Driver", 'String'>
    readonly active: FieldRef<"Driver", 'Boolean'>
    readonly activeSeason: FieldRef<"Driver", 'Boolean'>
    readonly teamId: FieldRef<"Driver", 'String'>
    readonly color: FieldRef<"Driver", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Driver findUnique
   */
  export type DriverFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver findUniqueOrThrow
   */
  export type DriverFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver findFirst
   */
  export type DriverFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drivers.
     */
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver findFirstOrThrow
   */
  export type DriverFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drivers.
     */
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver findMany
   */
  export type DriverFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Drivers to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver create
   */
  export type DriverCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The data needed to create a Driver.
     */
    data: XOR<DriverCreateInput, DriverUncheckedCreateInput>
  }

  /**
   * Driver createMany
   */
  export type DriverCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Drivers.
     */
    data: DriverCreateManyInput | DriverCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Driver createManyAndReturn
   */
  export type DriverCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * The data used to create many Drivers.
     */
    data: DriverCreateManyInput | DriverCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Driver update
   */
  export type DriverUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The data needed to update a Driver.
     */
    data: XOR<DriverUpdateInput, DriverUncheckedUpdateInput>
    /**
     * Choose, which Driver to update.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver updateMany
   */
  export type DriverUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Drivers.
     */
    data: XOR<DriverUpdateManyMutationInput, DriverUncheckedUpdateManyInput>
    /**
     * Filter which Drivers to update
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to update.
     */
    limit?: number
  }

  /**
   * Driver updateManyAndReturn
   */
  export type DriverUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * The data used to update Drivers.
     */
    data: XOR<DriverUpdateManyMutationInput, DriverUncheckedUpdateManyInput>
    /**
     * Filter which Drivers to update
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Driver upsert
   */
  export type DriverUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The filter to search for the Driver to update in case it exists.
     */
    where: DriverWhereUniqueInput
    /**
     * In case the Driver found by the `where` argument doesn't exist, create a new Driver with this data.
     */
    create: XOR<DriverCreateInput, DriverUncheckedCreateInput>
    /**
     * In case the Driver was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DriverUpdateInput, DriverUncheckedUpdateInput>
  }

  /**
   * Driver delete
   */
  export type DriverDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter which Driver to delete.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver deleteMany
   */
  export type DriverDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Drivers to delete
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to delete.
     */
    limit?: number
  }

  /**
   * Driver.votes
   */
  export type Driver$votesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    where?: VoteWhereInput
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    cursor?: VoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoteScalarFieldEnum | VoteScalarFieldEnum[]
  }

  /**
   * Driver.seasonVotes
   */
  export type Driver$seasonVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    where?: SeasonVoteWhereInput
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    cursor?: SeasonVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SeasonVoteScalarFieldEnum | SeasonVoteScalarFieldEnum[]
  }

  /**
   * Driver.favorited
   */
  export type Driver$favoritedArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Driver.fastestLapUsers
   */
  export type Driver$fastestLapUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Driver.mostDotdUsers
   */
  export type Driver$mostDotdUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Driver without action
   */
  export type DriverDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
  }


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
    username: string | null
    password: string | null
    name: string | null
    isAdmin: boolean | null
    teamId: string | null
    favoriteDriverId: string | null
    fastestLapDriverId: string | null
    fastestPitstopTeamId: string | null
    mostDotdDriverId: string | null
    mostDnfRange: string | null
    firstRaceCollision: boolean | null
    firstRaceRain: boolean | null
    unlockedSeason: boolean | null
    avatar: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    username: string | null
    password: string | null
    name: string | null
    isAdmin: boolean | null
    teamId: string | null
    favoriteDriverId: string | null
    fastestLapDriverId: string | null
    fastestPitstopTeamId: string | null
    mostDotdDriverId: string | null
    mostDnfRange: string | null
    firstRaceCollision: boolean | null
    firstRaceRain: boolean | null
    unlockedSeason: boolean | null
    avatar: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    password: number
    name: number
    isAdmin: number
    teamId: number
    favoriteDriverId: number
    fastestLapDriverId: number
    fastestPitstopTeamId: number
    mostDotdDriverId: number
    mostDnfRange: number
    firstRaceCollision: number
    firstRaceRain: number
    unlockedSeason: number
    avatar: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    password?: true
    name?: true
    isAdmin?: true
    teamId?: true
    favoriteDriverId?: true
    fastestLapDriverId?: true
    fastestPitstopTeamId?: true
    mostDotdDriverId?: true
    mostDnfRange?: true
    firstRaceCollision?: true
    firstRaceRain?: true
    unlockedSeason?: true
    avatar?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    password?: true
    name?: true
    isAdmin?: true
    teamId?: true
    favoriteDriverId?: true
    fastestLapDriverId?: true
    fastestPitstopTeamId?: true
    mostDotdDriverId?: true
    mostDnfRange?: true
    firstRaceCollision?: true
    firstRaceRain?: true
    unlockedSeason?: true
    avatar?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    password?: true
    name?: true
    isAdmin?: true
    teamId?: true
    favoriteDriverId?: true
    fastestLapDriverId?: true
    fastestPitstopTeamId?: true
    mostDotdDriverId?: true
    mostDnfRange?: true
    firstRaceCollision?: true
    firstRaceRain?: true
    unlockedSeason?: true
    avatar?: true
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
    username: string
    password: string
    name: string | null
    isAdmin: boolean
    teamId: string | null
    favoriteDriverId: string | null
    fastestLapDriverId: string | null
    fastestPitstopTeamId: string | null
    mostDotdDriverId: string | null
    mostDnfRange: string | null
    firstRaceCollision: boolean | null
    firstRaceRain: boolean | null
    unlockedSeason: boolean
    avatar: string | null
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
    username?: boolean
    password?: boolean
    name?: boolean
    isAdmin?: boolean
    teamId?: boolean
    favoriteDriverId?: boolean
    fastestLapDriverId?: boolean
    fastestPitstopTeamId?: boolean
    mostDotdDriverId?: boolean
    mostDnfRange?: boolean
    firstRaceCollision?: boolean
    firstRaceRain?: boolean
    unlockedSeason?: boolean
    avatar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
    votes?: boolean | User$votesArgs<ExtArgs>
    seasonVotes?: boolean | User$seasonVotesArgs<ExtArgs>
    raceScores?: boolean | User$raceScoresArgs<ExtArgs>
    raceExtraVotes?: boolean | User$raceExtraVotesArgs<ExtArgs>
    passwordResetTokens?: boolean | User$passwordResetTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    password?: boolean
    name?: boolean
    isAdmin?: boolean
    teamId?: boolean
    favoriteDriverId?: boolean
    fastestLapDriverId?: boolean
    fastestPitstopTeamId?: boolean
    mostDotdDriverId?: boolean
    mostDnfRange?: boolean
    firstRaceCollision?: boolean
    firstRaceRain?: boolean
    unlockedSeason?: boolean
    avatar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    password?: boolean
    name?: boolean
    isAdmin?: boolean
    teamId?: boolean
    favoriteDriverId?: boolean
    fastestLapDriverId?: boolean
    fastestPitstopTeamId?: boolean
    mostDotdDriverId?: boolean
    mostDnfRange?: boolean
    firstRaceCollision?: boolean
    firstRaceRain?: boolean
    unlockedSeason?: boolean
    avatar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    password?: boolean
    name?: boolean
    isAdmin?: boolean
    teamId?: boolean
    favoriteDriverId?: boolean
    fastestLapDriverId?: boolean
    fastestPitstopTeamId?: boolean
    mostDotdDriverId?: boolean
    mostDnfRange?: boolean
    firstRaceCollision?: boolean
    firstRaceRain?: boolean
    unlockedSeason?: boolean
    avatar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "password" | "name" | "isAdmin" | "teamId" | "favoriteDriverId" | "fastestLapDriverId" | "fastestPitstopTeamId" | "mostDotdDriverId" | "mostDnfRange" | "firstRaceCollision" | "firstRaceRain" | "unlockedSeason" | "avatar" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
    votes?: boolean | User$votesArgs<ExtArgs>
    seasonVotes?: boolean | User$seasonVotesArgs<ExtArgs>
    raceScores?: boolean | User$raceScoresArgs<ExtArgs>
    raceExtraVotes?: boolean | User$raceExtraVotesArgs<ExtArgs>
    passwordResetTokens?: boolean | User$passwordResetTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    team?: boolean | User$teamArgs<ExtArgs>
    favoriteDriver?: boolean | User$favoriteDriverArgs<ExtArgs>
    fastestLapDriver?: boolean | User$fastestLapDriverArgs<ExtArgs>
    fastestPitstopTeam?: boolean | User$fastestPitstopTeamArgs<ExtArgs>
    mostDotdDriver?: boolean | User$mostDotdDriverArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      team: Prisma.$TeamPayload<ExtArgs> | null
      favoriteDriver: Prisma.$DriverPayload<ExtArgs> | null
      fastestLapDriver: Prisma.$DriverPayload<ExtArgs> | null
      fastestPitstopTeam: Prisma.$TeamPayload<ExtArgs> | null
      mostDotdDriver: Prisma.$DriverPayload<ExtArgs> | null
      votes: Prisma.$VotePayload<ExtArgs>[]
      seasonVotes: Prisma.$SeasonVotePayload<ExtArgs>[]
      raceScores: Prisma.$RaceScorePayload<ExtArgs>[]
      raceExtraVotes: Prisma.$RaceExtraVotePayload<ExtArgs>[]
      passwordResetTokens: Prisma.$PasswordResetTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      username: string
      password: string
      name: string | null
      isAdmin: boolean
      teamId: string | null
      favoriteDriverId: string | null
      fastestLapDriverId: string | null
      fastestPitstopTeamId: string | null
      mostDotdDriverId: string | null
      mostDnfRange: string | null
      firstRaceCollision: boolean | null
      firstRaceRain: boolean | null
      unlockedSeason: boolean
      avatar: string | null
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
    team<T extends User$teamArgs<ExtArgs> = {}>(args?: Subset<T, User$teamArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    favoriteDriver<T extends User$favoriteDriverArgs<ExtArgs> = {}>(args?: Subset<T, User$favoriteDriverArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    fastestLapDriver<T extends User$fastestLapDriverArgs<ExtArgs> = {}>(args?: Subset<T, User$fastestLapDriverArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    fastestPitstopTeam<T extends User$fastestPitstopTeamArgs<ExtArgs> = {}>(args?: Subset<T, User$fastestPitstopTeamArgs<ExtArgs>>): Prisma__TeamClient<$Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    mostDotdDriver<T extends User$mostDotdDriverArgs<ExtArgs> = {}>(args?: Subset<T, User$mostDotdDriverArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    votes<T extends User$votesArgs<ExtArgs> = {}>(args?: Subset<T, User$votesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    seasonVotes<T extends User$seasonVotesArgs<ExtArgs> = {}>(args?: Subset<T, User$seasonVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    raceScores<T extends User$raceScoresArgs<ExtArgs> = {}>(args?: Subset<T, User$raceScoresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    raceExtraVotes<T extends User$raceExtraVotesArgs<ExtArgs> = {}>(args?: Subset<T, User$raceExtraVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    passwordResetTokens<T extends User$passwordResetTokensArgs<ExtArgs> = {}>(args?: Subset<T, User$passwordResetTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly username: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly isAdmin: FieldRef<"User", 'Boolean'>
    readonly teamId: FieldRef<"User", 'String'>
    readonly favoriteDriverId: FieldRef<"User", 'String'>
    readonly fastestLapDriverId: FieldRef<"User", 'String'>
    readonly fastestPitstopTeamId: FieldRef<"User", 'String'>
    readonly mostDotdDriverId: FieldRef<"User", 'String'>
    readonly mostDnfRange: FieldRef<"User", 'String'>
    readonly firstRaceCollision: FieldRef<"User", 'Boolean'>
    readonly firstRaceRain: FieldRef<"User", 'Boolean'>
    readonly unlockedSeason: FieldRef<"User", 'Boolean'>
    readonly avatar: FieldRef<"User", 'String'>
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
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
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
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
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
   * User.team
   */
  export type User$teamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    where?: TeamWhereInput
  }

  /**
   * User.favoriteDriver
   */
  export type User$favoriteDriverArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    where?: DriverWhereInput
  }

  /**
   * User.fastestLapDriver
   */
  export type User$fastestLapDriverArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    where?: DriverWhereInput
  }

  /**
   * User.fastestPitstopTeam
   */
  export type User$fastestPitstopTeamArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: TeamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Team
     */
    omit?: TeamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeamInclude<ExtArgs> | null
    where?: TeamWhereInput
  }

  /**
   * User.mostDotdDriver
   */
  export type User$mostDotdDriverArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    where?: DriverWhereInput
  }

  /**
   * User.votes
   */
  export type User$votesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    where?: VoteWhereInput
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    cursor?: VoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoteScalarFieldEnum | VoteScalarFieldEnum[]
  }

  /**
   * User.seasonVotes
   */
  export type User$seasonVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    where?: SeasonVoteWhereInput
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    cursor?: SeasonVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SeasonVoteScalarFieldEnum | SeasonVoteScalarFieldEnum[]
  }

  /**
   * User.raceScores
   */
  export type User$raceScoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    where?: RaceScoreWhereInput
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    cursor?: RaceScoreWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RaceScoreScalarFieldEnum | RaceScoreScalarFieldEnum[]
  }

  /**
   * User.raceExtraVotes
   */
  export type User$raceExtraVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    where?: RaceExtraVoteWhereInput
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    cursor?: RaceExtraVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RaceExtraVoteScalarFieldEnum | RaceExtraVoteScalarFieldEnum[]
  }

  /**
   * User.passwordResetTokens
   */
  export type User$passwordResetTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    cursor?: PasswordResetTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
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
   * Model Vote
   */

  export type AggregateVote = {
    _count: VoteCountAggregateOutputType | null
    _min: VoteMinAggregateOutputType | null
    _max: VoteMaxAggregateOutputType | null
  }

  export type VoteMinAggregateOutputType = {
    id: string | null
    userId: string | null
    driverId: string | null
    raceRound: string | null
    createdAt: Date | null
  }

  export type VoteMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    driverId: string | null
    raceRound: string | null
    createdAt: Date | null
  }

  export type VoteCountAggregateOutputType = {
    id: number
    userId: number
    driverId: number
    raceRound: number
    createdAt: number
    _all: number
  }


  export type VoteMinAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    raceRound?: true
    createdAt?: true
  }

  export type VoteMaxAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    raceRound?: true
    createdAt?: true
  }

  export type VoteCountAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    raceRound?: true
    createdAt?: true
    _all?: true
  }

  export type VoteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vote to aggregate.
     */
    where?: VoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votes to fetch.
     */
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Votes
    **/
    _count?: true | VoteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VoteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VoteMaxAggregateInputType
  }

  export type GetVoteAggregateType<T extends VoteAggregateArgs> = {
        [P in keyof T & keyof AggregateVote]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVote[P]>
      : GetScalarType<T[P], AggregateVote[P]>
  }




  export type VoteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteWhereInput
    orderBy?: VoteOrderByWithAggregationInput | VoteOrderByWithAggregationInput[]
    by: VoteScalarFieldEnum[] | VoteScalarFieldEnum
    having?: VoteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VoteCountAggregateInputType | true
    _min?: VoteMinAggregateInputType
    _max?: VoteMaxAggregateInputType
  }

  export type VoteGroupByOutputType = {
    id: string
    userId: string
    driverId: string
    raceRound: string
    createdAt: Date
    _count: VoteCountAggregateOutputType | null
    _min: VoteMinAggregateOutputType | null
    _max: VoteMaxAggregateOutputType | null
  }

  type GetVoteGroupByPayload<T extends VoteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VoteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VoteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VoteGroupByOutputType[P]>
            : GetScalarType<T[P], VoteGroupByOutputType[P]>
        }
      >
    >


  export type VoteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    raceRound?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vote"]>

  export type VoteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    raceRound?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vote"]>

  export type VoteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    raceRound?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vote"]>

  export type VoteSelectScalar = {
    id?: boolean
    userId?: boolean
    driverId?: boolean
    raceRound?: boolean
    createdAt?: boolean
  }

  export type VoteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "driverId" | "raceRound" | "createdAt", ExtArgs["result"]["vote"]>
  export type VoteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type VoteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type VoteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }

  export type $VotePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vote"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      driver: Prisma.$DriverPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      driverId: string
      raceRound: string
      createdAt: Date
    }, ExtArgs["result"]["vote"]>
    composites: {}
  }

  type VoteGetPayload<S extends boolean | null | undefined | VoteDefaultArgs> = $Result.GetResult<Prisma.$VotePayload, S>

  type VoteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VoteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VoteCountAggregateInputType | true
    }

  export interface VoteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vote'], meta: { name: 'Vote' } }
    /**
     * Find zero or one Vote that matches the filter.
     * @param {VoteFindUniqueArgs} args - Arguments to find a Vote
     * @example
     * // Get one Vote
     * const vote = await prisma.vote.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VoteFindUniqueArgs>(args: SelectSubset<T, VoteFindUniqueArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Vote that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VoteFindUniqueOrThrowArgs} args - Arguments to find a Vote
     * @example
     * // Get one Vote
     * const vote = await prisma.vote.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VoteFindUniqueOrThrowArgs>(args: SelectSubset<T, VoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vote that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteFindFirstArgs} args - Arguments to find a Vote
     * @example
     * // Get one Vote
     * const vote = await prisma.vote.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VoteFindFirstArgs>(args?: SelectSubset<T, VoteFindFirstArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vote that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteFindFirstOrThrowArgs} args - Arguments to find a Vote
     * @example
     * // Get one Vote
     * const vote = await prisma.vote.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VoteFindFirstOrThrowArgs>(args?: SelectSubset<T, VoteFindFirstOrThrowArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Votes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Votes
     * const votes = await prisma.vote.findMany()
     * 
     * // Get first 10 Votes
     * const votes = await prisma.vote.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const voteWithIdOnly = await prisma.vote.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VoteFindManyArgs>(args?: SelectSubset<T, VoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Vote.
     * @param {VoteCreateArgs} args - Arguments to create a Vote.
     * @example
     * // Create one Vote
     * const Vote = await prisma.vote.create({
     *   data: {
     *     // ... data to create a Vote
     *   }
     * })
     * 
     */
    create<T extends VoteCreateArgs>(args: SelectSubset<T, VoteCreateArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Votes.
     * @param {VoteCreateManyArgs} args - Arguments to create many Votes.
     * @example
     * // Create many Votes
     * const vote = await prisma.vote.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VoteCreateManyArgs>(args?: SelectSubset<T, VoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Votes and returns the data saved in the database.
     * @param {VoteCreateManyAndReturnArgs} args - Arguments to create many Votes.
     * @example
     * // Create many Votes
     * const vote = await prisma.vote.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Votes and only return the `id`
     * const voteWithIdOnly = await prisma.vote.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VoteCreateManyAndReturnArgs>(args?: SelectSubset<T, VoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Vote.
     * @param {VoteDeleteArgs} args - Arguments to delete one Vote.
     * @example
     * // Delete one Vote
     * const Vote = await prisma.vote.delete({
     *   where: {
     *     // ... filter to delete one Vote
     *   }
     * })
     * 
     */
    delete<T extends VoteDeleteArgs>(args: SelectSubset<T, VoteDeleteArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Vote.
     * @param {VoteUpdateArgs} args - Arguments to update one Vote.
     * @example
     * // Update one Vote
     * const vote = await prisma.vote.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VoteUpdateArgs>(args: SelectSubset<T, VoteUpdateArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Votes.
     * @param {VoteDeleteManyArgs} args - Arguments to filter Votes to delete.
     * @example
     * // Delete a few Votes
     * const { count } = await prisma.vote.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VoteDeleteManyArgs>(args?: SelectSubset<T, VoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Votes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Votes
     * const vote = await prisma.vote.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VoteUpdateManyArgs>(args: SelectSubset<T, VoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Votes and returns the data updated in the database.
     * @param {VoteUpdateManyAndReturnArgs} args - Arguments to update many Votes.
     * @example
     * // Update many Votes
     * const vote = await prisma.vote.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Votes and only return the `id`
     * const voteWithIdOnly = await prisma.vote.updateManyAndReturn({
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
    updateManyAndReturn<T extends VoteUpdateManyAndReturnArgs>(args: SelectSubset<T, VoteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Vote.
     * @param {VoteUpsertArgs} args - Arguments to update or create a Vote.
     * @example
     * // Update or create a Vote
     * const vote = await prisma.vote.upsert({
     *   create: {
     *     // ... data to create a Vote
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vote we want to update
     *   }
     * })
     */
    upsert<T extends VoteUpsertArgs>(args: SelectSubset<T, VoteUpsertArgs<ExtArgs>>): Prisma__VoteClient<$Result.GetResult<Prisma.$VotePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Votes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteCountArgs} args - Arguments to filter Votes to count.
     * @example
     * // Count the number of Votes
     * const count = await prisma.vote.count({
     *   where: {
     *     // ... the filter for the Votes we want to count
     *   }
     * })
    **/
    count<T extends VoteCountArgs>(
      args?: Subset<T, VoteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VoteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VoteAggregateArgs>(args: Subset<T, VoteAggregateArgs>): Prisma.PrismaPromise<GetVoteAggregateType<T>>

    /**
     * Group by Vote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteGroupByArgs} args - Group by arguments.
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
      T extends VoteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VoteGroupByArgs['orderBy'] }
        : { orderBy?: VoteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vote model
   */
  readonly fields: VoteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vote.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VoteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    driver<T extends DriverDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DriverDefaultArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Vote model
   */
  interface VoteFieldRefs {
    readonly id: FieldRef<"Vote", 'String'>
    readonly userId: FieldRef<"Vote", 'String'>
    readonly driverId: FieldRef<"Vote", 'String'>
    readonly raceRound: FieldRef<"Vote", 'String'>
    readonly createdAt: FieldRef<"Vote", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Vote findUnique
   */
  export type VoteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter, which Vote to fetch.
     */
    where: VoteWhereUniqueInput
  }

  /**
   * Vote findUniqueOrThrow
   */
  export type VoteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter, which Vote to fetch.
     */
    where: VoteWhereUniqueInput
  }

  /**
   * Vote findFirst
   */
  export type VoteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter, which Vote to fetch.
     */
    where?: VoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votes to fetch.
     */
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Votes.
     */
    cursor?: VoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Votes.
     */
    distinct?: VoteScalarFieldEnum | VoteScalarFieldEnum[]
  }

  /**
   * Vote findFirstOrThrow
   */
  export type VoteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter, which Vote to fetch.
     */
    where?: VoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votes to fetch.
     */
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Votes.
     */
    cursor?: VoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Votes.
     */
    distinct?: VoteScalarFieldEnum | VoteScalarFieldEnum[]
  }

  /**
   * Vote findMany
   */
  export type VoteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter, which Votes to fetch.
     */
    where?: VoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Votes to fetch.
     */
    orderBy?: VoteOrderByWithRelationInput | VoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Votes.
     */
    cursor?: VoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Votes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Votes.
     */
    skip?: number
    distinct?: VoteScalarFieldEnum | VoteScalarFieldEnum[]
  }

  /**
   * Vote create
   */
  export type VoteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * The data needed to create a Vote.
     */
    data: XOR<VoteCreateInput, VoteUncheckedCreateInput>
  }

  /**
   * Vote createMany
   */
  export type VoteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Votes.
     */
    data: VoteCreateManyInput | VoteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vote createManyAndReturn
   */
  export type VoteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * The data used to create many Votes.
     */
    data: VoteCreateManyInput | VoteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vote update
   */
  export type VoteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * The data needed to update a Vote.
     */
    data: XOR<VoteUpdateInput, VoteUncheckedUpdateInput>
    /**
     * Choose, which Vote to update.
     */
    where: VoteWhereUniqueInput
  }

  /**
   * Vote updateMany
   */
  export type VoteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Votes.
     */
    data: XOR<VoteUpdateManyMutationInput, VoteUncheckedUpdateManyInput>
    /**
     * Filter which Votes to update
     */
    where?: VoteWhereInput
    /**
     * Limit how many Votes to update.
     */
    limit?: number
  }

  /**
   * Vote updateManyAndReturn
   */
  export type VoteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * The data used to update Votes.
     */
    data: XOR<VoteUpdateManyMutationInput, VoteUncheckedUpdateManyInput>
    /**
     * Filter which Votes to update
     */
    where?: VoteWhereInput
    /**
     * Limit how many Votes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vote upsert
   */
  export type VoteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * The filter to search for the Vote to update in case it exists.
     */
    where: VoteWhereUniqueInput
    /**
     * In case the Vote found by the `where` argument doesn't exist, create a new Vote with this data.
     */
    create: XOR<VoteCreateInput, VoteUncheckedCreateInput>
    /**
     * In case the Vote was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VoteUpdateInput, VoteUncheckedUpdateInput>
  }

  /**
   * Vote delete
   */
  export type VoteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
    /**
     * Filter which Vote to delete.
     */
    where: VoteWhereUniqueInput
  }

  /**
   * Vote deleteMany
   */
  export type VoteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Votes to delete
     */
    where?: VoteWhereInput
    /**
     * Limit how many Votes to delete.
     */
    limit?: number
  }

  /**
   * Vote without action
   */
  export type VoteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vote
     */
    select?: VoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vote
     */
    omit?: VoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteInclude<ExtArgs> | null
  }


  /**
   * Model SeasonVote
   */

  export type AggregateSeasonVote = {
    _count: SeasonVoteCountAggregateOutputType | null
    _avg: SeasonVoteAvgAggregateOutputType | null
    _sum: SeasonVoteSumAggregateOutputType | null
    _min: SeasonVoteMinAggregateOutputType | null
    _max: SeasonVoteMaxAggregateOutputType | null
  }

  export type SeasonVoteAvgAggregateOutputType = {
    position: number | null
    season: number | null
  }

  export type SeasonVoteSumAggregateOutputType = {
    position: number | null
    season: number | null
  }

  export type SeasonVoteMinAggregateOutputType = {
    id: string | null
    userId: string | null
    driverId: string | null
    position: number | null
    season: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SeasonVoteMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    driverId: string | null
    position: number | null
    season: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SeasonVoteCountAggregateOutputType = {
    id: number
    userId: number
    driverId: number
    position: number
    season: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SeasonVoteAvgAggregateInputType = {
    position?: true
    season?: true
  }

  export type SeasonVoteSumAggregateInputType = {
    position?: true
    season?: true
  }

  export type SeasonVoteMinAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    position?: true
    season?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SeasonVoteMaxAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    position?: true
    season?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SeasonVoteCountAggregateInputType = {
    id?: true
    userId?: true
    driverId?: true
    position?: true
    season?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SeasonVoteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeasonVote to aggregate.
     */
    where?: SeasonVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeasonVotes to fetch.
     */
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SeasonVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeasonVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeasonVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SeasonVotes
    **/
    _count?: true | SeasonVoteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SeasonVoteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SeasonVoteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SeasonVoteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SeasonVoteMaxAggregateInputType
  }

  export type GetSeasonVoteAggregateType<T extends SeasonVoteAggregateArgs> = {
        [P in keyof T & keyof AggregateSeasonVote]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSeasonVote[P]>
      : GetScalarType<T[P], AggregateSeasonVote[P]>
  }




  export type SeasonVoteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeasonVoteWhereInput
    orderBy?: SeasonVoteOrderByWithAggregationInput | SeasonVoteOrderByWithAggregationInput[]
    by: SeasonVoteScalarFieldEnum[] | SeasonVoteScalarFieldEnum
    having?: SeasonVoteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SeasonVoteCountAggregateInputType | true
    _avg?: SeasonVoteAvgAggregateInputType
    _sum?: SeasonVoteSumAggregateInputType
    _min?: SeasonVoteMinAggregateInputType
    _max?: SeasonVoteMaxAggregateInputType
  }

  export type SeasonVoteGroupByOutputType = {
    id: string
    userId: string
    driverId: string
    position: number
    season: number
    createdAt: Date
    updatedAt: Date
    _count: SeasonVoteCountAggregateOutputType | null
    _avg: SeasonVoteAvgAggregateOutputType | null
    _sum: SeasonVoteSumAggregateOutputType | null
    _min: SeasonVoteMinAggregateOutputType | null
    _max: SeasonVoteMaxAggregateOutputType | null
  }

  type GetSeasonVoteGroupByPayload<T extends SeasonVoteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SeasonVoteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SeasonVoteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SeasonVoteGroupByOutputType[P]>
            : GetScalarType<T[P], SeasonVoteGroupByOutputType[P]>
        }
      >
    >


  export type SeasonVoteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    position?: boolean
    season?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seasonVote"]>

  export type SeasonVoteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    position?: boolean
    season?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seasonVote"]>

  export type SeasonVoteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    driverId?: boolean
    position?: boolean
    season?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["seasonVote"]>

  export type SeasonVoteSelectScalar = {
    id?: boolean
    userId?: boolean
    driverId?: boolean
    position?: boolean
    season?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SeasonVoteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "driverId" | "position" | "season" | "createdAt" | "updatedAt", ExtArgs["result"]["seasonVote"]>
  export type SeasonVoteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type SeasonVoteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type SeasonVoteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }

  export type $SeasonVotePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SeasonVote"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      driver: Prisma.$DriverPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      driverId: string
      position: number
      season: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["seasonVote"]>
    composites: {}
  }

  type SeasonVoteGetPayload<S extends boolean | null | undefined | SeasonVoteDefaultArgs> = $Result.GetResult<Prisma.$SeasonVotePayload, S>

  type SeasonVoteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SeasonVoteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SeasonVoteCountAggregateInputType | true
    }

  export interface SeasonVoteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SeasonVote'], meta: { name: 'SeasonVote' } }
    /**
     * Find zero or one SeasonVote that matches the filter.
     * @param {SeasonVoteFindUniqueArgs} args - Arguments to find a SeasonVote
     * @example
     * // Get one SeasonVote
     * const seasonVote = await prisma.seasonVote.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SeasonVoteFindUniqueArgs>(args: SelectSubset<T, SeasonVoteFindUniqueArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SeasonVote that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SeasonVoteFindUniqueOrThrowArgs} args - Arguments to find a SeasonVote
     * @example
     * // Get one SeasonVote
     * const seasonVote = await prisma.seasonVote.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SeasonVoteFindUniqueOrThrowArgs>(args: SelectSubset<T, SeasonVoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SeasonVote that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteFindFirstArgs} args - Arguments to find a SeasonVote
     * @example
     * // Get one SeasonVote
     * const seasonVote = await prisma.seasonVote.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SeasonVoteFindFirstArgs>(args?: SelectSubset<T, SeasonVoteFindFirstArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SeasonVote that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteFindFirstOrThrowArgs} args - Arguments to find a SeasonVote
     * @example
     * // Get one SeasonVote
     * const seasonVote = await prisma.seasonVote.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SeasonVoteFindFirstOrThrowArgs>(args?: SelectSubset<T, SeasonVoteFindFirstOrThrowArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SeasonVotes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SeasonVotes
     * const seasonVotes = await prisma.seasonVote.findMany()
     * 
     * // Get first 10 SeasonVotes
     * const seasonVotes = await prisma.seasonVote.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const seasonVoteWithIdOnly = await prisma.seasonVote.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SeasonVoteFindManyArgs>(args?: SelectSubset<T, SeasonVoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SeasonVote.
     * @param {SeasonVoteCreateArgs} args - Arguments to create a SeasonVote.
     * @example
     * // Create one SeasonVote
     * const SeasonVote = await prisma.seasonVote.create({
     *   data: {
     *     // ... data to create a SeasonVote
     *   }
     * })
     * 
     */
    create<T extends SeasonVoteCreateArgs>(args: SelectSubset<T, SeasonVoteCreateArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SeasonVotes.
     * @param {SeasonVoteCreateManyArgs} args - Arguments to create many SeasonVotes.
     * @example
     * // Create many SeasonVotes
     * const seasonVote = await prisma.seasonVote.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SeasonVoteCreateManyArgs>(args?: SelectSubset<T, SeasonVoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SeasonVotes and returns the data saved in the database.
     * @param {SeasonVoteCreateManyAndReturnArgs} args - Arguments to create many SeasonVotes.
     * @example
     * // Create many SeasonVotes
     * const seasonVote = await prisma.seasonVote.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SeasonVotes and only return the `id`
     * const seasonVoteWithIdOnly = await prisma.seasonVote.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SeasonVoteCreateManyAndReturnArgs>(args?: SelectSubset<T, SeasonVoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SeasonVote.
     * @param {SeasonVoteDeleteArgs} args - Arguments to delete one SeasonVote.
     * @example
     * // Delete one SeasonVote
     * const SeasonVote = await prisma.seasonVote.delete({
     *   where: {
     *     // ... filter to delete one SeasonVote
     *   }
     * })
     * 
     */
    delete<T extends SeasonVoteDeleteArgs>(args: SelectSubset<T, SeasonVoteDeleteArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SeasonVote.
     * @param {SeasonVoteUpdateArgs} args - Arguments to update one SeasonVote.
     * @example
     * // Update one SeasonVote
     * const seasonVote = await prisma.seasonVote.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SeasonVoteUpdateArgs>(args: SelectSubset<T, SeasonVoteUpdateArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SeasonVotes.
     * @param {SeasonVoteDeleteManyArgs} args - Arguments to filter SeasonVotes to delete.
     * @example
     * // Delete a few SeasonVotes
     * const { count } = await prisma.seasonVote.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SeasonVoteDeleteManyArgs>(args?: SelectSubset<T, SeasonVoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeasonVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SeasonVotes
     * const seasonVote = await prisma.seasonVote.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SeasonVoteUpdateManyArgs>(args: SelectSubset<T, SeasonVoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SeasonVotes and returns the data updated in the database.
     * @param {SeasonVoteUpdateManyAndReturnArgs} args - Arguments to update many SeasonVotes.
     * @example
     * // Update many SeasonVotes
     * const seasonVote = await prisma.seasonVote.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SeasonVotes and only return the `id`
     * const seasonVoteWithIdOnly = await prisma.seasonVote.updateManyAndReturn({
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
    updateManyAndReturn<T extends SeasonVoteUpdateManyAndReturnArgs>(args: SelectSubset<T, SeasonVoteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SeasonVote.
     * @param {SeasonVoteUpsertArgs} args - Arguments to update or create a SeasonVote.
     * @example
     * // Update or create a SeasonVote
     * const seasonVote = await prisma.seasonVote.upsert({
     *   create: {
     *     // ... data to create a SeasonVote
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SeasonVote we want to update
     *   }
     * })
     */
    upsert<T extends SeasonVoteUpsertArgs>(args: SelectSubset<T, SeasonVoteUpsertArgs<ExtArgs>>): Prisma__SeasonVoteClient<$Result.GetResult<Prisma.$SeasonVotePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SeasonVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteCountArgs} args - Arguments to filter SeasonVotes to count.
     * @example
     * // Count the number of SeasonVotes
     * const count = await prisma.seasonVote.count({
     *   where: {
     *     // ... the filter for the SeasonVotes we want to count
     *   }
     * })
    **/
    count<T extends SeasonVoteCountArgs>(
      args?: Subset<T, SeasonVoteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SeasonVoteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SeasonVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SeasonVoteAggregateArgs>(args: Subset<T, SeasonVoteAggregateArgs>): Prisma.PrismaPromise<GetSeasonVoteAggregateType<T>>

    /**
     * Group by SeasonVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonVoteGroupByArgs} args - Group by arguments.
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
      T extends SeasonVoteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SeasonVoteGroupByArgs['orderBy'] }
        : { orderBy?: SeasonVoteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SeasonVoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeasonVoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SeasonVote model
   */
  readonly fields: SeasonVoteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SeasonVote.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SeasonVoteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    driver<T extends DriverDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DriverDefaultArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SeasonVote model
   */
  interface SeasonVoteFieldRefs {
    readonly id: FieldRef<"SeasonVote", 'String'>
    readonly userId: FieldRef<"SeasonVote", 'String'>
    readonly driverId: FieldRef<"SeasonVote", 'String'>
    readonly position: FieldRef<"SeasonVote", 'Int'>
    readonly season: FieldRef<"SeasonVote", 'Int'>
    readonly createdAt: FieldRef<"SeasonVote", 'DateTime'>
    readonly updatedAt: FieldRef<"SeasonVote", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SeasonVote findUnique
   */
  export type SeasonVoteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter, which SeasonVote to fetch.
     */
    where: SeasonVoteWhereUniqueInput
  }

  /**
   * SeasonVote findUniqueOrThrow
   */
  export type SeasonVoteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter, which SeasonVote to fetch.
     */
    where: SeasonVoteWhereUniqueInput
  }

  /**
   * SeasonVote findFirst
   */
  export type SeasonVoteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter, which SeasonVote to fetch.
     */
    where?: SeasonVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeasonVotes to fetch.
     */
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeasonVotes.
     */
    cursor?: SeasonVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeasonVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeasonVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeasonVotes.
     */
    distinct?: SeasonVoteScalarFieldEnum | SeasonVoteScalarFieldEnum[]
  }

  /**
   * SeasonVote findFirstOrThrow
   */
  export type SeasonVoteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter, which SeasonVote to fetch.
     */
    where?: SeasonVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeasonVotes to fetch.
     */
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SeasonVotes.
     */
    cursor?: SeasonVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeasonVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeasonVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SeasonVotes.
     */
    distinct?: SeasonVoteScalarFieldEnum | SeasonVoteScalarFieldEnum[]
  }

  /**
   * SeasonVote findMany
   */
  export type SeasonVoteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter, which SeasonVotes to fetch.
     */
    where?: SeasonVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SeasonVotes to fetch.
     */
    orderBy?: SeasonVoteOrderByWithRelationInput | SeasonVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SeasonVotes.
     */
    cursor?: SeasonVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SeasonVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SeasonVotes.
     */
    skip?: number
    distinct?: SeasonVoteScalarFieldEnum | SeasonVoteScalarFieldEnum[]
  }

  /**
   * SeasonVote create
   */
  export type SeasonVoteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * The data needed to create a SeasonVote.
     */
    data: XOR<SeasonVoteCreateInput, SeasonVoteUncheckedCreateInput>
  }

  /**
   * SeasonVote createMany
   */
  export type SeasonVoteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SeasonVotes.
     */
    data: SeasonVoteCreateManyInput | SeasonVoteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SeasonVote createManyAndReturn
   */
  export type SeasonVoteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * The data used to create many SeasonVotes.
     */
    data: SeasonVoteCreateManyInput | SeasonVoteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeasonVote update
   */
  export type SeasonVoteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * The data needed to update a SeasonVote.
     */
    data: XOR<SeasonVoteUpdateInput, SeasonVoteUncheckedUpdateInput>
    /**
     * Choose, which SeasonVote to update.
     */
    where: SeasonVoteWhereUniqueInput
  }

  /**
   * SeasonVote updateMany
   */
  export type SeasonVoteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SeasonVotes.
     */
    data: XOR<SeasonVoteUpdateManyMutationInput, SeasonVoteUncheckedUpdateManyInput>
    /**
     * Filter which SeasonVotes to update
     */
    where?: SeasonVoteWhereInput
    /**
     * Limit how many SeasonVotes to update.
     */
    limit?: number
  }

  /**
   * SeasonVote updateManyAndReturn
   */
  export type SeasonVoteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * The data used to update SeasonVotes.
     */
    data: XOR<SeasonVoteUpdateManyMutationInput, SeasonVoteUncheckedUpdateManyInput>
    /**
     * Filter which SeasonVotes to update
     */
    where?: SeasonVoteWhereInput
    /**
     * Limit how many SeasonVotes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SeasonVote upsert
   */
  export type SeasonVoteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * The filter to search for the SeasonVote to update in case it exists.
     */
    where: SeasonVoteWhereUniqueInput
    /**
     * In case the SeasonVote found by the `where` argument doesn't exist, create a new SeasonVote with this data.
     */
    create: XOR<SeasonVoteCreateInput, SeasonVoteUncheckedCreateInput>
    /**
     * In case the SeasonVote was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SeasonVoteUpdateInput, SeasonVoteUncheckedUpdateInput>
  }

  /**
   * SeasonVote delete
   */
  export type SeasonVoteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
    /**
     * Filter which SeasonVote to delete.
     */
    where: SeasonVoteWhereUniqueInput
  }

  /**
   * SeasonVote deleteMany
   */
  export type SeasonVoteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SeasonVotes to delete
     */
    where?: SeasonVoteWhereInput
    /**
     * Limit how many SeasonVotes to delete.
     */
    limit?: number
  }

  /**
   * SeasonVote without action
   */
  export type SeasonVoteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SeasonVote
     */
    select?: SeasonVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SeasonVote
     */
    omit?: SeasonVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SeasonVoteInclude<ExtArgs> | null
  }


  /**
   * Model Race
   */

  export type AggregateRace = {
    _count: RaceCountAggregateOutputType | null
    _avg: RaceAvgAggregateOutputType | null
    _sum: RaceSumAggregateOutputType | null
    _min: RaceMinAggregateOutputType | null
    _max: RaceMaxAggregateOutputType | null
  }

  export type RaceAvgAggregateOutputType = {
    round: number | null
    actualDnfCount: number | null
  }

  export type RaceSumAggregateOutputType = {
    round: number | null
    actualDnfCount: number | null
  }

  export type RaceMinAggregateOutputType = {
    id: string | null
    round: number | null
    name: string | null
    location: string | null
    date: Date | null
    circuitId: string | null
    url: string | null
    country: string | null
    trackImage: string | null
    isTesting: boolean | null
    completed: boolean | null
    canceled: boolean | null
    hasSprint: boolean | null
    sprintDate: Date | null
    sprintCompleted: boolean | null
    actualDotd: string | null
    actualDnfCount: number | null
    actualFastestLap: string | null
    actualStartCollision: boolean | null
  }

  export type RaceMaxAggregateOutputType = {
    id: string | null
    round: number | null
    name: string | null
    location: string | null
    date: Date | null
    circuitId: string | null
    url: string | null
    country: string | null
    trackImage: string | null
    isTesting: boolean | null
    completed: boolean | null
    canceled: boolean | null
    hasSprint: boolean | null
    sprintDate: Date | null
    sprintCompleted: boolean | null
    actualDotd: string | null
    actualDnfCount: number | null
    actualFastestLap: string | null
    actualStartCollision: boolean | null
  }

  export type RaceCountAggregateOutputType = {
    id: number
    round: number
    name: number
    location: number
    date: number
    circuitId: number
    url: number
    country: number
    trackImage: number
    isTesting: number
    completed: number
    canceled: number
    results: number
    hasSprint: number
    sprintDate: number
    sprintCompleted: number
    sprintResults: number
    actualDotd: number
    actualDnfCount: number
    actualFastestLap: number
    actualStartCollision: number
    _all: number
  }


  export type RaceAvgAggregateInputType = {
    round?: true
    actualDnfCount?: true
  }

  export type RaceSumAggregateInputType = {
    round?: true
    actualDnfCount?: true
  }

  export type RaceMinAggregateInputType = {
    id?: true
    round?: true
    name?: true
    location?: true
    date?: true
    circuitId?: true
    url?: true
    country?: true
    trackImage?: true
    isTesting?: true
    completed?: true
    canceled?: true
    hasSprint?: true
    sprintDate?: true
    sprintCompleted?: true
    actualDotd?: true
    actualDnfCount?: true
    actualFastestLap?: true
    actualStartCollision?: true
  }

  export type RaceMaxAggregateInputType = {
    id?: true
    round?: true
    name?: true
    location?: true
    date?: true
    circuitId?: true
    url?: true
    country?: true
    trackImage?: true
    isTesting?: true
    completed?: true
    canceled?: true
    hasSprint?: true
    sprintDate?: true
    sprintCompleted?: true
    actualDotd?: true
    actualDnfCount?: true
    actualFastestLap?: true
    actualStartCollision?: true
  }

  export type RaceCountAggregateInputType = {
    id?: true
    round?: true
    name?: true
    location?: true
    date?: true
    circuitId?: true
    url?: true
    country?: true
    trackImage?: true
    isTesting?: true
    completed?: true
    canceled?: true
    results?: true
    hasSprint?: true
    sprintDate?: true
    sprintCompleted?: true
    sprintResults?: true
    actualDotd?: true
    actualDnfCount?: true
    actualFastestLap?: true
    actualStartCollision?: true
    _all?: true
  }

  export type RaceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Race to aggregate.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Races
    **/
    _count?: true | RaceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RaceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RaceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RaceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RaceMaxAggregateInputType
  }

  export type GetRaceAggregateType<T extends RaceAggregateArgs> = {
        [P in keyof T & keyof AggregateRace]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRace[P]>
      : GetScalarType<T[P], AggregateRace[P]>
  }




  export type RaceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceWhereInput
    orderBy?: RaceOrderByWithAggregationInput | RaceOrderByWithAggregationInput[]
    by: RaceScalarFieldEnum[] | RaceScalarFieldEnum
    having?: RaceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RaceCountAggregateInputType | true
    _avg?: RaceAvgAggregateInputType
    _sum?: RaceSumAggregateInputType
    _min?: RaceMinAggregateInputType
    _max?: RaceMaxAggregateInputType
  }

  export type RaceGroupByOutputType = {
    id: string
    round: number
    name: string
    location: string
    date: Date
    circuitId: string | null
    url: string | null
    country: string | null
    trackImage: string | null
    isTesting: boolean
    completed: boolean
    canceled: boolean
    results: string[]
    hasSprint: boolean
    sprintDate: Date | null
    sprintCompleted: boolean
    sprintResults: string[]
    actualDotd: string | null
    actualDnfCount: number | null
    actualFastestLap: string | null
    actualStartCollision: boolean | null
    _count: RaceCountAggregateOutputType | null
    _avg: RaceAvgAggregateOutputType | null
    _sum: RaceSumAggregateOutputType | null
    _min: RaceMinAggregateOutputType | null
    _max: RaceMaxAggregateOutputType | null
  }

  type GetRaceGroupByPayload<T extends RaceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RaceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RaceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RaceGroupByOutputType[P]>
            : GetScalarType<T[P], RaceGroupByOutputType[P]>
        }
      >
    >


  export type RaceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    round?: boolean
    name?: boolean
    location?: boolean
    date?: boolean
    circuitId?: boolean
    url?: boolean
    country?: boolean
    trackImage?: boolean
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: boolean
    hasSprint?: boolean
    sprintDate?: boolean
    sprintCompleted?: boolean
    sprintResults?: boolean
    actualDotd?: boolean
    actualDnfCount?: boolean
    actualFastestLap?: boolean
    actualStartCollision?: boolean
    scores?: boolean | Race$scoresArgs<ExtArgs>
    extraVotes?: boolean | Race$extraVotesArgs<ExtArgs>
    _count?: boolean | RaceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["race"]>

  export type RaceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    round?: boolean
    name?: boolean
    location?: boolean
    date?: boolean
    circuitId?: boolean
    url?: boolean
    country?: boolean
    trackImage?: boolean
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: boolean
    hasSprint?: boolean
    sprintDate?: boolean
    sprintCompleted?: boolean
    sprintResults?: boolean
    actualDotd?: boolean
    actualDnfCount?: boolean
    actualFastestLap?: boolean
    actualStartCollision?: boolean
  }, ExtArgs["result"]["race"]>

  export type RaceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    round?: boolean
    name?: boolean
    location?: boolean
    date?: boolean
    circuitId?: boolean
    url?: boolean
    country?: boolean
    trackImage?: boolean
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: boolean
    hasSprint?: boolean
    sprintDate?: boolean
    sprintCompleted?: boolean
    sprintResults?: boolean
    actualDotd?: boolean
    actualDnfCount?: boolean
    actualFastestLap?: boolean
    actualStartCollision?: boolean
  }, ExtArgs["result"]["race"]>

  export type RaceSelectScalar = {
    id?: boolean
    round?: boolean
    name?: boolean
    location?: boolean
    date?: boolean
    circuitId?: boolean
    url?: boolean
    country?: boolean
    trackImage?: boolean
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: boolean
    hasSprint?: boolean
    sprintDate?: boolean
    sprintCompleted?: boolean
    sprintResults?: boolean
    actualDotd?: boolean
    actualDnfCount?: boolean
    actualFastestLap?: boolean
    actualStartCollision?: boolean
  }

  export type RaceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "round" | "name" | "location" | "date" | "circuitId" | "url" | "country" | "trackImage" | "isTesting" | "completed" | "canceled" | "results" | "hasSprint" | "sprintDate" | "sprintCompleted" | "sprintResults" | "actualDotd" | "actualDnfCount" | "actualFastestLap" | "actualStartCollision", ExtArgs["result"]["race"]>
  export type RaceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scores?: boolean | Race$scoresArgs<ExtArgs>
    extraVotes?: boolean | Race$extraVotesArgs<ExtArgs>
    _count?: boolean | RaceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RaceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RaceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RacePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Race"
    objects: {
      scores: Prisma.$RaceScorePayload<ExtArgs>[]
      extraVotes: Prisma.$RaceExtraVotePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      round: number
      name: string
      location: string
      date: Date
      circuitId: string | null
      url: string | null
      country: string | null
      trackImage: string | null
      isTesting: boolean
      completed: boolean
      canceled: boolean
      results: string[]
      hasSprint: boolean
      sprintDate: Date | null
      sprintCompleted: boolean
      sprintResults: string[]
      actualDotd: string | null
      actualDnfCount: number | null
      actualFastestLap: string | null
      actualStartCollision: boolean | null
    }, ExtArgs["result"]["race"]>
    composites: {}
  }

  type RaceGetPayload<S extends boolean | null | undefined | RaceDefaultArgs> = $Result.GetResult<Prisma.$RacePayload, S>

  type RaceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RaceCountAggregateInputType | true
    }

  export interface RaceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Race'], meta: { name: 'Race' } }
    /**
     * Find zero or one Race that matches the filter.
     * @param {RaceFindUniqueArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RaceFindUniqueArgs>(args: SelectSubset<T, RaceFindUniqueArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Race that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RaceFindUniqueOrThrowArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RaceFindUniqueOrThrowArgs>(args: SelectSubset<T, RaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Race that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindFirstArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RaceFindFirstArgs>(args?: SelectSubset<T, RaceFindFirstArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Race that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindFirstOrThrowArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RaceFindFirstOrThrowArgs>(args?: SelectSubset<T, RaceFindFirstOrThrowArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Races that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Races
     * const races = await prisma.race.findMany()
     * 
     * // Get first 10 Races
     * const races = await prisma.race.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const raceWithIdOnly = await prisma.race.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RaceFindManyArgs>(args?: SelectSubset<T, RaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Race.
     * @param {RaceCreateArgs} args - Arguments to create a Race.
     * @example
     * // Create one Race
     * const Race = await prisma.race.create({
     *   data: {
     *     // ... data to create a Race
     *   }
     * })
     * 
     */
    create<T extends RaceCreateArgs>(args: SelectSubset<T, RaceCreateArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Races.
     * @param {RaceCreateManyArgs} args - Arguments to create many Races.
     * @example
     * // Create many Races
     * const race = await prisma.race.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RaceCreateManyArgs>(args?: SelectSubset<T, RaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Races and returns the data saved in the database.
     * @param {RaceCreateManyAndReturnArgs} args - Arguments to create many Races.
     * @example
     * // Create many Races
     * const race = await prisma.race.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Races and only return the `id`
     * const raceWithIdOnly = await prisma.race.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RaceCreateManyAndReturnArgs>(args?: SelectSubset<T, RaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Race.
     * @param {RaceDeleteArgs} args - Arguments to delete one Race.
     * @example
     * // Delete one Race
     * const Race = await prisma.race.delete({
     *   where: {
     *     // ... filter to delete one Race
     *   }
     * })
     * 
     */
    delete<T extends RaceDeleteArgs>(args: SelectSubset<T, RaceDeleteArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Race.
     * @param {RaceUpdateArgs} args - Arguments to update one Race.
     * @example
     * // Update one Race
     * const race = await prisma.race.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RaceUpdateArgs>(args: SelectSubset<T, RaceUpdateArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Races.
     * @param {RaceDeleteManyArgs} args - Arguments to filter Races to delete.
     * @example
     * // Delete a few Races
     * const { count } = await prisma.race.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RaceDeleteManyArgs>(args?: SelectSubset<T, RaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Races.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Races
     * const race = await prisma.race.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RaceUpdateManyArgs>(args: SelectSubset<T, RaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Races and returns the data updated in the database.
     * @param {RaceUpdateManyAndReturnArgs} args - Arguments to update many Races.
     * @example
     * // Update many Races
     * const race = await prisma.race.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Races and only return the `id`
     * const raceWithIdOnly = await prisma.race.updateManyAndReturn({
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
    updateManyAndReturn<T extends RaceUpdateManyAndReturnArgs>(args: SelectSubset<T, RaceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Race.
     * @param {RaceUpsertArgs} args - Arguments to update or create a Race.
     * @example
     * // Update or create a Race
     * const race = await prisma.race.upsert({
     *   create: {
     *     // ... data to create a Race
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Race we want to update
     *   }
     * })
     */
    upsert<T extends RaceUpsertArgs>(args: SelectSubset<T, RaceUpsertArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Races.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceCountArgs} args - Arguments to filter Races to count.
     * @example
     * // Count the number of Races
     * const count = await prisma.race.count({
     *   where: {
     *     // ... the filter for the Races we want to count
     *   }
     * })
    **/
    count<T extends RaceCountArgs>(
      args?: Subset<T, RaceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RaceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Race.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RaceAggregateArgs>(args: Subset<T, RaceAggregateArgs>): Prisma.PrismaPromise<GetRaceAggregateType<T>>

    /**
     * Group by Race.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceGroupByArgs} args - Group by arguments.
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
      T extends RaceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RaceGroupByArgs['orderBy'] }
        : { orderBy?: RaceGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Race model
   */
  readonly fields: RaceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Race.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RaceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scores<T extends Race$scoresArgs<ExtArgs> = {}>(args?: Subset<T, Race$scoresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    extraVotes<T extends Race$extraVotesArgs<ExtArgs> = {}>(args?: Subset<T, Race$extraVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Race model
   */
  interface RaceFieldRefs {
    readonly id: FieldRef<"Race", 'String'>
    readonly round: FieldRef<"Race", 'Int'>
    readonly name: FieldRef<"Race", 'String'>
    readonly location: FieldRef<"Race", 'String'>
    readonly date: FieldRef<"Race", 'DateTime'>
    readonly circuitId: FieldRef<"Race", 'String'>
    readonly url: FieldRef<"Race", 'String'>
    readonly country: FieldRef<"Race", 'String'>
    readonly trackImage: FieldRef<"Race", 'String'>
    readonly isTesting: FieldRef<"Race", 'Boolean'>
    readonly completed: FieldRef<"Race", 'Boolean'>
    readonly canceled: FieldRef<"Race", 'Boolean'>
    readonly results: FieldRef<"Race", 'String[]'>
    readonly hasSprint: FieldRef<"Race", 'Boolean'>
    readonly sprintDate: FieldRef<"Race", 'DateTime'>
    readonly sprintCompleted: FieldRef<"Race", 'Boolean'>
    readonly sprintResults: FieldRef<"Race", 'String[]'>
    readonly actualDotd: FieldRef<"Race", 'String'>
    readonly actualDnfCount: FieldRef<"Race", 'Int'>
    readonly actualFastestLap: FieldRef<"Race", 'String'>
    readonly actualStartCollision: FieldRef<"Race", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Race findUnique
   */
  export type RaceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race findUniqueOrThrow
   */
  export type RaceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race findFirst
   */
  export type RaceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Races.
     */
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race findFirstOrThrow
   */
  export type RaceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Races.
     */
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race findMany
   */
  export type RaceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Races to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race create
   */
  export type RaceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The data needed to create a Race.
     */
    data: XOR<RaceCreateInput, RaceUncheckedCreateInput>
  }

  /**
   * Race createMany
   */
  export type RaceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Races.
     */
    data: RaceCreateManyInput | RaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Race createManyAndReturn
   */
  export type RaceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * The data used to create many Races.
     */
    data: RaceCreateManyInput | RaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Race update
   */
  export type RaceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The data needed to update a Race.
     */
    data: XOR<RaceUpdateInput, RaceUncheckedUpdateInput>
    /**
     * Choose, which Race to update.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race updateMany
   */
  export type RaceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Races.
     */
    data: XOR<RaceUpdateManyMutationInput, RaceUncheckedUpdateManyInput>
    /**
     * Filter which Races to update
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to update.
     */
    limit?: number
  }

  /**
   * Race updateManyAndReturn
   */
  export type RaceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * The data used to update Races.
     */
    data: XOR<RaceUpdateManyMutationInput, RaceUncheckedUpdateManyInput>
    /**
     * Filter which Races to update
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to update.
     */
    limit?: number
  }

  /**
   * Race upsert
   */
  export type RaceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The filter to search for the Race to update in case it exists.
     */
    where: RaceWhereUniqueInput
    /**
     * In case the Race found by the `where` argument doesn't exist, create a new Race with this data.
     */
    create: XOR<RaceCreateInput, RaceUncheckedCreateInput>
    /**
     * In case the Race was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RaceUpdateInput, RaceUncheckedUpdateInput>
  }

  /**
   * Race delete
   */
  export type RaceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter which Race to delete.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race deleteMany
   */
  export type RaceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Races to delete
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to delete.
     */
    limit?: number
  }

  /**
   * Race.scores
   */
  export type Race$scoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    where?: RaceScoreWhereInput
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    cursor?: RaceScoreWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RaceScoreScalarFieldEnum | RaceScoreScalarFieldEnum[]
  }

  /**
   * Race.extraVotes
   */
  export type Race$extraVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    where?: RaceExtraVoteWhereInput
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    cursor?: RaceExtraVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RaceExtraVoteScalarFieldEnum | RaceExtraVoteScalarFieldEnum[]
  }

  /**
   * Race without action
   */
  export type RaceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
  }


  /**
   * Model RaceExtraVote
   */

  export type AggregateRaceExtraVote = {
    _count: RaceExtraVoteCountAggregateOutputType | null
    _avg: RaceExtraVoteAvgAggregateOutputType | null
    _sum: RaceExtraVoteSumAggregateOutputType | null
    _min: RaceExtraVoteMinAggregateOutputType | null
    _max: RaceExtraVoteMaxAggregateOutputType | null
  }

  export type RaceExtraVoteAvgAggregateOutputType = {
    raceRound: number | null
    dnfCount: number | null
  }

  export type RaceExtraVoteSumAggregateOutputType = {
    raceRound: number | null
    dnfCount: number | null
  }

  export type RaceExtraVoteMinAggregateOutputType = {
    id: string | null
    userId: string | null
    raceRound: number | null
    dotdDriverId: string | null
    dnfCount: number | null
    fastestLapDriverId: string | null
    startCollision: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RaceExtraVoteMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    raceRound: number | null
    dotdDriverId: string | null
    dnfCount: number | null
    fastestLapDriverId: string | null
    startCollision: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RaceExtraVoteCountAggregateOutputType = {
    id: number
    userId: number
    raceRound: number
    dotdDriverId: number
    dnfCount: number
    fastestLapDriverId: number
    startCollision: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RaceExtraVoteAvgAggregateInputType = {
    raceRound?: true
    dnfCount?: true
  }

  export type RaceExtraVoteSumAggregateInputType = {
    raceRound?: true
    dnfCount?: true
  }

  export type RaceExtraVoteMinAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    dotdDriverId?: true
    dnfCount?: true
    fastestLapDriverId?: true
    startCollision?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RaceExtraVoteMaxAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    dotdDriverId?: true
    dnfCount?: true
    fastestLapDriverId?: true
    startCollision?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RaceExtraVoteCountAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    dotdDriverId?: true
    dnfCount?: true
    fastestLapDriverId?: true
    startCollision?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RaceExtraVoteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RaceExtraVote to aggregate.
     */
    where?: RaceExtraVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceExtraVotes to fetch.
     */
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RaceExtraVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceExtraVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceExtraVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RaceExtraVotes
    **/
    _count?: true | RaceExtraVoteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RaceExtraVoteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RaceExtraVoteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RaceExtraVoteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RaceExtraVoteMaxAggregateInputType
  }

  export type GetRaceExtraVoteAggregateType<T extends RaceExtraVoteAggregateArgs> = {
        [P in keyof T & keyof AggregateRaceExtraVote]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRaceExtraVote[P]>
      : GetScalarType<T[P], AggregateRaceExtraVote[P]>
  }




  export type RaceExtraVoteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceExtraVoteWhereInput
    orderBy?: RaceExtraVoteOrderByWithAggregationInput | RaceExtraVoteOrderByWithAggregationInput[]
    by: RaceExtraVoteScalarFieldEnum[] | RaceExtraVoteScalarFieldEnum
    having?: RaceExtraVoteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RaceExtraVoteCountAggregateInputType | true
    _avg?: RaceExtraVoteAvgAggregateInputType
    _sum?: RaceExtraVoteSumAggregateInputType
    _min?: RaceExtraVoteMinAggregateInputType
    _max?: RaceExtraVoteMaxAggregateInputType
  }

  export type RaceExtraVoteGroupByOutputType = {
    id: string
    userId: string
    raceRound: number
    dotdDriverId: string | null
    dnfCount: number | null
    fastestLapDriverId: string | null
    startCollision: boolean | null
    createdAt: Date
    updatedAt: Date
    _count: RaceExtraVoteCountAggregateOutputType | null
    _avg: RaceExtraVoteAvgAggregateOutputType | null
    _sum: RaceExtraVoteSumAggregateOutputType | null
    _min: RaceExtraVoteMinAggregateOutputType | null
    _max: RaceExtraVoteMaxAggregateOutputType | null
  }

  type GetRaceExtraVoteGroupByPayload<T extends RaceExtraVoteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RaceExtraVoteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RaceExtraVoteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RaceExtraVoteGroupByOutputType[P]>
            : GetScalarType<T[P], RaceExtraVoteGroupByOutputType[P]>
        }
      >
    >


  export type RaceExtraVoteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    dotdDriverId?: boolean
    dnfCount?: boolean
    fastestLapDriverId?: boolean
    startCollision?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceExtraVote"]>

  export type RaceExtraVoteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    dotdDriverId?: boolean
    dnfCount?: boolean
    fastestLapDriverId?: boolean
    startCollision?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceExtraVote"]>

  export type RaceExtraVoteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    dotdDriverId?: boolean
    dnfCount?: boolean
    fastestLapDriverId?: boolean
    startCollision?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceExtraVote"]>

  export type RaceExtraVoteSelectScalar = {
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    dotdDriverId?: boolean
    dnfCount?: boolean
    fastestLapDriverId?: boolean
    startCollision?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RaceExtraVoteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "raceRound" | "dotdDriverId" | "dnfCount" | "fastestLapDriverId" | "startCollision" | "createdAt" | "updatedAt", ExtArgs["result"]["raceExtraVote"]>
  export type RaceExtraVoteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }
  export type RaceExtraVoteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }
  export type RaceExtraVoteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }

  export type $RaceExtraVotePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RaceExtraVote"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      race: Prisma.$RacePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      raceRound: number
      dotdDriverId: string | null
      dnfCount: number | null
      fastestLapDriverId: string | null
      startCollision: boolean | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["raceExtraVote"]>
    composites: {}
  }

  type RaceExtraVoteGetPayload<S extends boolean | null | undefined | RaceExtraVoteDefaultArgs> = $Result.GetResult<Prisma.$RaceExtraVotePayload, S>

  type RaceExtraVoteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RaceExtraVoteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RaceExtraVoteCountAggregateInputType | true
    }

  export interface RaceExtraVoteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RaceExtraVote'], meta: { name: 'RaceExtraVote' } }
    /**
     * Find zero or one RaceExtraVote that matches the filter.
     * @param {RaceExtraVoteFindUniqueArgs} args - Arguments to find a RaceExtraVote
     * @example
     * // Get one RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RaceExtraVoteFindUniqueArgs>(args: SelectSubset<T, RaceExtraVoteFindUniqueArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RaceExtraVote that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RaceExtraVoteFindUniqueOrThrowArgs} args - Arguments to find a RaceExtraVote
     * @example
     * // Get one RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RaceExtraVoteFindUniqueOrThrowArgs>(args: SelectSubset<T, RaceExtraVoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RaceExtraVote that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteFindFirstArgs} args - Arguments to find a RaceExtraVote
     * @example
     * // Get one RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RaceExtraVoteFindFirstArgs>(args?: SelectSubset<T, RaceExtraVoteFindFirstArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RaceExtraVote that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteFindFirstOrThrowArgs} args - Arguments to find a RaceExtraVote
     * @example
     * // Get one RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RaceExtraVoteFindFirstOrThrowArgs>(args?: SelectSubset<T, RaceExtraVoteFindFirstOrThrowArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RaceExtraVotes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RaceExtraVotes
     * const raceExtraVotes = await prisma.raceExtraVote.findMany()
     * 
     * // Get first 10 RaceExtraVotes
     * const raceExtraVotes = await prisma.raceExtraVote.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const raceExtraVoteWithIdOnly = await prisma.raceExtraVote.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RaceExtraVoteFindManyArgs>(args?: SelectSubset<T, RaceExtraVoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RaceExtraVote.
     * @param {RaceExtraVoteCreateArgs} args - Arguments to create a RaceExtraVote.
     * @example
     * // Create one RaceExtraVote
     * const RaceExtraVote = await prisma.raceExtraVote.create({
     *   data: {
     *     // ... data to create a RaceExtraVote
     *   }
     * })
     * 
     */
    create<T extends RaceExtraVoteCreateArgs>(args: SelectSubset<T, RaceExtraVoteCreateArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RaceExtraVotes.
     * @param {RaceExtraVoteCreateManyArgs} args - Arguments to create many RaceExtraVotes.
     * @example
     * // Create many RaceExtraVotes
     * const raceExtraVote = await prisma.raceExtraVote.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RaceExtraVoteCreateManyArgs>(args?: SelectSubset<T, RaceExtraVoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RaceExtraVotes and returns the data saved in the database.
     * @param {RaceExtraVoteCreateManyAndReturnArgs} args - Arguments to create many RaceExtraVotes.
     * @example
     * // Create many RaceExtraVotes
     * const raceExtraVote = await prisma.raceExtraVote.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RaceExtraVotes and only return the `id`
     * const raceExtraVoteWithIdOnly = await prisma.raceExtraVote.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RaceExtraVoteCreateManyAndReturnArgs>(args?: SelectSubset<T, RaceExtraVoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RaceExtraVote.
     * @param {RaceExtraVoteDeleteArgs} args - Arguments to delete one RaceExtraVote.
     * @example
     * // Delete one RaceExtraVote
     * const RaceExtraVote = await prisma.raceExtraVote.delete({
     *   where: {
     *     // ... filter to delete one RaceExtraVote
     *   }
     * })
     * 
     */
    delete<T extends RaceExtraVoteDeleteArgs>(args: SelectSubset<T, RaceExtraVoteDeleteArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RaceExtraVote.
     * @param {RaceExtraVoteUpdateArgs} args - Arguments to update one RaceExtraVote.
     * @example
     * // Update one RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RaceExtraVoteUpdateArgs>(args: SelectSubset<T, RaceExtraVoteUpdateArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RaceExtraVotes.
     * @param {RaceExtraVoteDeleteManyArgs} args - Arguments to filter RaceExtraVotes to delete.
     * @example
     * // Delete a few RaceExtraVotes
     * const { count } = await prisma.raceExtraVote.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RaceExtraVoteDeleteManyArgs>(args?: SelectSubset<T, RaceExtraVoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RaceExtraVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RaceExtraVotes
     * const raceExtraVote = await prisma.raceExtraVote.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RaceExtraVoteUpdateManyArgs>(args: SelectSubset<T, RaceExtraVoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RaceExtraVotes and returns the data updated in the database.
     * @param {RaceExtraVoteUpdateManyAndReturnArgs} args - Arguments to update many RaceExtraVotes.
     * @example
     * // Update many RaceExtraVotes
     * const raceExtraVote = await prisma.raceExtraVote.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RaceExtraVotes and only return the `id`
     * const raceExtraVoteWithIdOnly = await prisma.raceExtraVote.updateManyAndReturn({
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
    updateManyAndReturn<T extends RaceExtraVoteUpdateManyAndReturnArgs>(args: SelectSubset<T, RaceExtraVoteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RaceExtraVote.
     * @param {RaceExtraVoteUpsertArgs} args - Arguments to update or create a RaceExtraVote.
     * @example
     * // Update or create a RaceExtraVote
     * const raceExtraVote = await prisma.raceExtraVote.upsert({
     *   create: {
     *     // ... data to create a RaceExtraVote
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RaceExtraVote we want to update
     *   }
     * })
     */
    upsert<T extends RaceExtraVoteUpsertArgs>(args: SelectSubset<T, RaceExtraVoteUpsertArgs<ExtArgs>>): Prisma__RaceExtraVoteClient<$Result.GetResult<Prisma.$RaceExtraVotePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RaceExtraVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteCountArgs} args - Arguments to filter RaceExtraVotes to count.
     * @example
     * // Count the number of RaceExtraVotes
     * const count = await prisma.raceExtraVote.count({
     *   where: {
     *     // ... the filter for the RaceExtraVotes we want to count
     *   }
     * })
    **/
    count<T extends RaceExtraVoteCountArgs>(
      args?: Subset<T, RaceExtraVoteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RaceExtraVoteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RaceExtraVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RaceExtraVoteAggregateArgs>(args: Subset<T, RaceExtraVoteAggregateArgs>): Prisma.PrismaPromise<GetRaceExtraVoteAggregateType<T>>

    /**
     * Group by RaceExtraVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceExtraVoteGroupByArgs} args - Group by arguments.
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
      T extends RaceExtraVoteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RaceExtraVoteGroupByArgs['orderBy'] }
        : { orderBy?: RaceExtraVoteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RaceExtraVoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRaceExtraVoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RaceExtraVote model
   */
  readonly fields: RaceExtraVoteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RaceExtraVote.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RaceExtraVoteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    race<T extends RaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RaceDefaultArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the RaceExtraVote model
   */
  interface RaceExtraVoteFieldRefs {
    readonly id: FieldRef<"RaceExtraVote", 'String'>
    readonly userId: FieldRef<"RaceExtraVote", 'String'>
    readonly raceRound: FieldRef<"RaceExtraVote", 'Int'>
    readonly dotdDriverId: FieldRef<"RaceExtraVote", 'String'>
    readonly dnfCount: FieldRef<"RaceExtraVote", 'Int'>
    readonly fastestLapDriverId: FieldRef<"RaceExtraVote", 'String'>
    readonly startCollision: FieldRef<"RaceExtraVote", 'Boolean'>
    readonly createdAt: FieldRef<"RaceExtraVote", 'DateTime'>
    readonly updatedAt: FieldRef<"RaceExtraVote", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RaceExtraVote findUnique
   */
  export type RaceExtraVoteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter, which RaceExtraVote to fetch.
     */
    where: RaceExtraVoteWhereUniqueInput
  }

  /**
   * RaceExtraVote findUniqueOrThrow
   */
  export type RaceExtraVoteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter, which RaceExtraVote to fetch.
     */
    where: RaceExtraVoteWhereUniqueInput
  }

  /**
   * RaceExtraVote findFirst
   */
  export type RaceExtraVoteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter, which RaceExtraVote to fetch.
     */
    where?: RaceExtraVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceExtraVotes to fetch.
     */
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RaceExtraVotes.
     */
    cursor?: RaceExtraVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceExtraVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceExtraVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RaceExtraVotes.
     */
    distinct?: RaceExtraVoteScalarFieldEnum | RaceExtraVoteScalarFieldEnum[]
  }

  /**
   * RaceExtraVote findFirstOrThrow
   */
  export type RaceExtraVoteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter, which RaceExtraVote to fetch.
     */
    where?: RaceExtraVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceExtraVotes to fetch.
     */
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RaceExtraVotes.
     */
    cursor?: RaceExtraVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceExtraVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceExtraVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RaceExtraVotes.
     */
    distinct?: RaceExtraVoteScalarFieldEnum | RaceExtraVoteScalarFieldEnum[]
  }

  /**
   * RaceExtraVote findMany
   */
  export type RaceExtraVoteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter, which RaceExtraVotes to fetch.
     */
    where?: RaceExtraVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceExtraVotes to fetch.
     */
    orderBy?: RaceExtraVoteOrderByWithRelationInput | RaceExtraVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RaceExtraVotes.
     */
    cursor?: RaceExtraVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceExtraVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceExtraVotes.
     */
    skip?: number
    distinct?: RaceExtraVoteScalarFieldEnum | RaceExtraVoteScalarFieldEnum[]
  }

  /**
   * RaceExtraVote create
   */
  export type RaceExtraVoteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * The data needed to create a RaceExtraVote.
     */
    data: XOR<RaceExtraVoteCreateInput, RaceExtraVoteUncheckedCreateInput>
  }

  /**
   * RaceExtraVote createMany
   */
  export type RaceExtraVoteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RaceExtraVotes.
     */
    data: RaceExtraVoteCreateManyInput | RaceExtraVoteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RaceExtraVote createManyAndReturn
   */
  export type RaceExtraVoteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * The data used to create many RaceExtraVotes.
     */
    data: RaceExtraVoteCreateManyInput | RaceExtraVoteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RaceExtraVote update
   */
  export type RaceExtraVoteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * The data needed to update a RaceExtraVote.
     */
    data: XOR<RaceExtraVoteUpdateInput, RaceExtraVoteUncheckedUpdateInput>
    /**
     * Choose, which RaceExtraVote to update.
     */
    where: RaceExtraVoteWhereUniqueInput
  }

  /**
   * RaceExtraVote updateMany
   */
  export type RaceExtraVoteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RaceExtraVotes.
     */
    data: XOR<RaceExtraVoteUpdateManyMutationInput, RaceExtraVoteUncheckedUpdateManyInput>
    /**
     * Filter which RaceExtraVotes to update
     */
    where?: RaceExtraVoteWhereInput
    /**
     * Limit how many RaceExtraVotes to update.
     */
    limit?: number
  }

  /**
   * RaceExtraVote updateManyAndReturn
   */
  export type RaceExtraVoteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * The data used to update RaceExtraVotes.
     */
    data: XOR<RaceExtraVoteUpdateManyMutationInput, RaceExtraVoteUncheckedUpdateManyInput>
    /**
     * Filter which RaceExtraVotes to update
     */
    where?: RaceExtraVoteWhereInput
    /**
     * Limit how many RaceExtraVotes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RaceExtraVote upsert
   */
  export type RaceExtraVoteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * The filter to search for the RaceExtraVote to update in case it exists.
     */
    where: RaceExtraVoteWhereUniqueInput
    /**
     * In case the RaceExtraVote found by the `where` argument doesn't exist, create a new RaceExtraVote with this data.
     */
    create: XOR<RaceExtraVoteCreateInput, RaceExtraVoteUncheckedCreateInput>
    /**
     * In case the RaceExtraVote was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RaceExtraVoteUpdateInput, RaceExtraVoteUncheckedUpdateInput>
  }

  /**
   * RaceExtraVote delete
   */
  export type RaceExtraVoteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
    /**
     * Filter which RaceExtraVote to delete.
     */
    where: RaceExtraVoteWhereUniqueInput
  }

  /**
   * RaceExtraVote deleteMany
   */
  export type RaceExtraVoteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RaceExtraVotes to delete
     */
    where?: RaceExtraVoteWhereInput
    /**
     * Limit how many RaceExtraVotes to delete.
     */
    limit?: number
  }

  /**
   * RaceExtraVote without action
   */
  export type RaceExtraVoteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceExtraVote
     */
    select?: RaceExtraVoteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceExtraVote
     */
    omit?: RaceExtraVoteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceExtraVoteInclude<ExtArgs> | null
  }


  /**
   * Model RaceScore
   */

  export type AggregateRaceScore = {
    _count: RaceScoreCountAggregateOutputType | null
    _avg: RaceScoreAvgAggregateOutputType | null
    _sum: RaceScoreSumAggregateOutputType | null
    _min: RaceScoreMinAggregateOutputType | null
    _max: RaceScoreMaxAggregateOutputType | null
  }

  export type RaceScoreAvgAggregateOutputType = {
    raceRound: number | null
    totalPoints: number | null
    perfectPredictions: number | null
  }

  export type RaceScoreSumAggregateOutputType = {
    raceRound: number | null
    totalPoints: number | null
    perfectPredictions: number | null
  }

  export type RaceScoreMinAggregateOutputType = {
    id: string | null
    userId: string | null
    raceRound: number | null
    isSprint: boolean | null
    totalPoints: number | null
    perfectPredictions: number | null
    createdAt: Date | null
  }

  export type RaceScoreMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    raceRound: number | null
    isSprint: boolean | null
    totalPoints: number | null
    perfectPredictions: number | null
    createdAt: Date | null
  }

  export type RaceScoreCountAggregateOutputType = {
    id: number
    userId: number
    raceRound: number
    isSprint: number
    totalPoints: number
    perfectPredictions: number
    details: number
    createdAt: number
    _all: number
  }


  export type RaceScoreAvgAggregateInputType = {
    raceRound?: true
    totalPoints?: true
    perfectPredictions?: true
  }

  export type RaceScoreSumAggregateInputType = {
    raceRound?: true
    totalPoints?: true
    perfectPredictions?: true
  }

  export type RaceScoreMinAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    isSprint?: true
    totalPoints?: true
    perfectPredictions?: true
    createdAt?: true
  }

  export type RaceScoreMaxAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    isSprint?: true
    totalPoints?: true
    perfectPredictions?: true
    createdAt?: true
  }

  export type RaceScoreCountAggregateInputType = {
    id?: true
    userId?: true
    raceRound?: true
    isSprint?: true
    totalPoints?: true
    perfectPredictions?: true
    details?: true
    createdAt?: true
    _all?: true
  }

  export type RaceScoreAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RaceScore to aggregate.
     */
    where?: RaceScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceScores to fetch.
     */
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RaceScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RaceScores
    **/
    _count?: true | RaceScoreCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RaceScoreAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RaceScoreSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RaceScoreMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RaceScoreMaxAggregateInputType
  }

  export type GetRaceScoreAggregateType<T extends RaceScoreAggregateArgs> = {
        [P in keyof T & keyof AggregateRaceScore]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRaceScore[P]>
      : GetScalarType<T[P], AggregateRaceScore[P]>
  }




  export type RaceScoreGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceScoreWhereInput
    orderBy?: RaceScoreOrderByWithAggregationInput | RaceScoreOrderByWithAggregationInput[]
    by: RaceScoreScalarFieldEnum[] | RaceScoreScalarFieldEnum
    having?: RaceScoreScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RaceScoreCountAggregateInputType | true
    _avg?: RaceScoreAvgAggregateInputType
    _sum?: RaceScoreSumAggregateInputType
    _min?: RaceScoreMinAggregateInputType
    _max?: RaceScoreMaxAggregateInputType
  }

  export type RaceScoreGroupByOutputType = {
    id: string
    userId: string
    raceRound: number
    isSprint: boolean
    totalPoints: number
    perfectPredictions: number
    details: JsonValue | null
    createdAt: Date
    _count: RaceScoreCountAggregateOutputType | null
    _avg: RaceScoreAvgAggregateOutputType | null
    _sum: RaceScoreSumAggregateOutputType | null
    _min: RaceScoreMinAggregateOutputType | null
    _max: RaceScoreMaxAggregateOutputType | null
  }

  type GetRaceScoreGroupByPayload<T extends RaceScoreGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RaceScoreGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RaceScoreGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RaceScoreGroupByOutputType[P]>
            : GetScalarType<T[P], RaceScoreGroupByOutputType[P]>
        }
      >
    >


  export type RaceScoreSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    isSprint?: boolean
    totalPoints?: boolean
    perfectPredictions?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceScore"]>

  export type RaceScoreSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    isSprint?: boolean
    totalPoints?: boolean
    perfectPredictions?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceScore"]>

  export type RaceScoreSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    isSprint?: boolean
    totalPoints?: boolean
    perfectPredictions?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["raceScore"]>

  export type RaceScoreSelectScalar = {
    id?: boolean
    userId?: boolean
    raceRound?: boolean
    isSprint?: boolean
    totalPoints?: boolean
    perfectPredictions?: boolean
    details?: boolean
    createdAt?: boolean
  }

  export type RaceScoreOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "raceRound" | "isSprint" | "totalPoints" | "perfectPredictions" | "details" | "createdAt", ExtArgs["result"]["raceScore"]>
  export type RaceScoreInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }
  export type RaceScoreIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }
  export type RaceScoreIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    race?: boolean | RaceDefaultArgs<ExtArgs>
  }

  export type $RaceScorePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RaceScore"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      race: Prisma.$RacePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      raceRound: number
      isSprint: boolean
      totalPoints: number
      perfectPredictions: number
      details: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["raceScore"]>
    composites: {}
  }

  type RaceScoreGetPayload<S extends boolean | null | undefined | RaceScoreDefaultArgs> = $Result.GetResult<Prisma.$RaceScorePayload, S>

  type RaceScoreCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RaceScoreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RaceScoreCountAggregateInputType | true
    }

  export interface RaceScoreDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RaceScore'], meta: { name: 'RaceScore' } }
    /**
     * Find zero or one RaceScore that matches the filter.
     * @param {RaceScoreFindUniqueArgs} args - Arguments to find a RaceScore
     * @example
     * // Get one RaceScore
     * const raceScore = await prisma.raceScore.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RaceScoreFindUniqueArgs>(args: SelectSubset<T, RaceScoreFindUniqueArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RaceScore that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RaceScoreFindUniqueOrThrowArgs} args - Arguments to find a RaceScore
     * @example
     * // Get one RaceScore
     * const raceScore = await prisma.raceScore.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RaceScoreFindUniqueOrThrowArgs>(args: SelectSubset<T, RaceScoreFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RaceScore that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreFindFirstArgs} args - Arguments to find a RaceScore
     * @example
     * // Get one RaceScore
     * const raceScore = await prisma.raceScore.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RaceScoreFindFirstArgs>(args?: SelectSubset<T, RaceScoreFindFirstArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RaceScore that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreFindFirstOrThrowArgs} args - Arguments to find a RaceScore
     * @example
     * // Get one RaceScore
     * const raceScore = await prisma.raceScore.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RaceScoreFindFirstOrThrowArgs>(args?: SelectSubset<T, RaceScoreFindFirstOrThrowArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RaceScores that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RaceScores
     * const raceScores = await prisma.raceScore.findMany()
     * 
     * // Get first 10 RaceScores
     * const raceScores = await prisma.raceScore.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const raceScoreWithIdOnly = await prisma.raceScore.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RaceScoreFindManyArgs>(args?: SelectSubset<T, RaceScoreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RaceScore.
     * @param {RaceScoreCreateArgs} args - Arguments to create a RaceScore.
     * @example
     * // Create one RaceScore
     * const RaceScore = await prisma.raceScore.create({
     *   data: {
     *     // ... data to create a RaceScore
     *   }
     * })
     * 
     */
    create<T extends RaceScoreCreateArgs>(args: SelectSubset<T, RaceScoreCreateArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RaceScores.
     * @param {RaceScoreCreateManyArgs} args - Arguments to create many RaceScores.
     * @example
     * // Create many RaceScores
     * const raceScore = await prisma.raceScore.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RaceScoreCreateManyArgs>(args?: SelectSubset<T, RaceScoreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RaceScores and returns the data saved in the database.
     * @param {RaceScoreCreateManyAndReturnArgs} args - Arguments to create many RaceScores.
     * @example
     * // Create many RaceScores
     * const raceScore = await prisma.raceScore.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RaceScores and only return the `id`
     * const raceScoreWithIdOnly = await prisma.raceScore.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RaceScoreCreateManyAndReturnArgs>(args?: SelectSubset<T, RaceScoreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RaceScore.
     * @param {RaceScoreDeleteArgs} args - Arguments to delete one RaceScore.
     * @example
     * // Delete one RaceScore
     * const RaceScore = await prisma.raceScore.delete({
     *   where: {
     *     // ... filter to delete one RaceScore
     *   }
     * })
     * 
     */
    delete<T extends RaceScoreDeleteArgs>(args: SelectSubset<T, RaceScoreDeleteArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RaceScore.
     * @param {RaceScoreUpdateArgs} args - Arguments to update one RaceScore.
     * @example
     * // Update one RaceScore
     * const raceScore = await prisma.raceScore.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RaceScoreUpdateArgs>(args: SelectSubset<T, RaceScoreUpdateArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RaceScores.
     * @param {RaceScoreDeleteManyArgs} args - Arguments to filter RaceScores to delete.
     * @example
     * // Delete a few RaceScores
     * const { count } = await prisma.raceScore.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RaceScoreDeleteManyArgs>(args?: SelectSubset<T, RaceScoreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RaceScores.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RaceScores
     * const raceScore = await prisma.raceScore.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RaceScoreUpdateManyArgs>(args: SelectSubset<T, RaceScoreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RaceScores and returns the data updated in the database.
     * @param {RaceScoreUpdateManyAndReturnArgs} args - Arguments to update many RaceScores.
     * @example
     * // Update many RaceScores
     * const raceScore = await prisma.raceScore.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RaceScores and only return the `id`
     * const raceScoreWithIdOnly = await prisma.raceScore.updateManyAndReturn({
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
    updateManyAndReturn<T extends RaceScoreUpdateManyAndReturnArgs>(args: SelectSubset<T, RaceScoreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RaceScore.
     * @param {RaceScoreUpsertArgs} args - Arguments to update or create a RaceScore.
     * @example
     * // Update or create a RaceScore
     * const raceScore = await prisma.raceScore.upsert({
     *   create: {
     *     // ... data to create a RaceScore
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RaceScore we want to update
     *   }
     * })
     */
    upsert<T extends RaceScoreUpsertArgs>(args: SelectSubset<T, RaceScoreUpsertArgs<ExtArgs>>): Prisma__RaceScoreClient<$Result.GetResult<Prisma.$RaceScorePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RaceScores.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreCountArgs} args - Arguments to filter RaceScores to count.
     * @example
     * // Count the number of RaceScores
     * const count = await prisma.raceScore.count({
     *   where: {
     *     // ... the filter for the RaceScores we want to count
     *   }
     * })
    **/
    count<T extends RaceScoreCountArgs>(
      args?: Subset<T, RaceScoreCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RaceScoreCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RaceScore.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RaceScoreAggregateArgs>(args: Subset<T, RaceScoreAggregateArgs>): Prisma.PrismaPromise<GetRaceScoreAggregateType<T>>

    /**
     * Group by RaceScore.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceScoreGroupByArgs} args - Group by arguments.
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
      T extends RaceScoreGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RaceScoreGroupByArgs['orderBy'] }
        : { orderBy?: RaceScoreGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RaceScoreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRaceScoreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RaceScore model
   */
  readonly fields: RaceScoreFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RaceScore.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RaceScoreClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    race<T extends RaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RaceDefaultArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the RaceScore model
   */
  interface RaceScoreFieldRefs {
    readonly id: FieldRef<"RaceScore", 'String'>
    readonly userId: FieldRef<"RaceScore", 'String'>
    readonly raceRound: FieldRef<"RaceScore", 'Int'>
    readonly isSprint: FieldRef<"RaceScore", 'Boolean'>
    readonly totalPoints: FieldRef<"RaceScore", 'Int'>
    readonly perfectPredictions: FieldRef<"RaceScore", 'Int'>
    readonly details: FieldRef<"RaceScore", 'Json'>
    readonly createdAt: FieldRef<"RaceScore", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RaceScore findUnique
   */
  export type RaceScoreFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter, which RaceScore to fetch.
     */
    where: RaceScoreWhereUniqueInput
  }

  /**
   * RaceScore findUniqueOrThrow
   */
  export type RaceScoreFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter, which RaceScore to fetch.
     */
    where: RaceScoreWhereUniqueInput
  }

  /**
   * RaceScore findFirst
   */
  export type RaceScoreFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter, which RaceScore to fetch.
     */
    where?: RaceScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceScores to fetch.
     */
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RaceScores.
     */
    cursor?: RaceScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RaceScores.
     */
    distinct?: RaceScoreScalarFieldEnum | RaceScoreScalarFieldEnum[]
  }

  /**
   * RaceScore findFirstOrThrow
   */
  export type RaceScoreFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter, which RaceScore to fetch.
     */
    where?: RaceScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceScores to fetch.
     */
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RaceScores.
     */
    cursor?: RaceScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceScores.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RaceScores.
     */
    distinct?: RaceScoreScalarFieldEnum | RaceScoreScalarFieldEnum[]
  }

  /**
   * RaceScore findMany
   */
  export type RaceScoreFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter, which RaceScores to fetch.
     */
    where?: RaceScoreWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RaceScores to fetch.
     */
    orderBy?: RaceScoreOrderByWithRelationInput | RaceScoreOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RaceScores.
     */
    cursor?: RaceScoreWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RaceScores from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RaceScores.
     */
    skip?: number
    distinct?: RaceScoreScalarFieldEnum | RaceScoreScalarFieldEnum[]
  }

  /**
   * RaceScore create
   */
  export type RaceScoreCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * The data needed to create a RaceScore.
     */
    data: XOR<RaceScoreCreateInput, RaceScoreUncheckedCreateInput>
  }

  /**
   * RaceScore createMany
   */
  export type RaceScoreCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RaceScores.
     */
    data: RaceScoreCreateManyInput | RaceScoreCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RaceScore createManyAndReturn
   */
  export type RaceScoreCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * The data used to create many RaceScores.
     */
    data: RaceScoreCreateManyInput | RaceScoreCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RaceScore update
   */
  export type RaceScoreUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * The data needed to update a RaceScore.
     */
    data: XOR<RaceScoreUpdateInput, RaceScoreUncheckedUpdateInput>
    /**
     * Choose, which RaceScore to update.
     */
    where: RaceScoreWhereUniqueInput
  }

  /**
   * RaceScore updateMany
   */
  export type RaceScoreUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RaceScores.
     */
    data: XOR<RaceScoreUpdateManyMutationInput, RaceScoreUncheckedUpdateManyInput>
    /**
     * Filter which RaceScores to update
     */
    where?: RaceScoreWhereInput
    /**
     * Limit how many RaceScores to update.
     */
    limit?: number
  }

  /**
   * RaceScore updateManyAndReturn
   */
  export type RaceScoreUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * The data used to update RaceScores.
     */
    data: XOR<RaceScoreUpdateManyMutationInput, RaceScoreUncheckedUpdateManyInput>
    /**
     * Filter which RaceScores to update
     */
    where?: RaceScoreWhereInput
    /**
     * Limit how many RaceScores to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RaceScore upsert
   */
  export type RaceScoreUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * The filter to search for the RaceScore to update in case it exists.
     */
    where: RaceScoreWhereUniqueInput
    /**
     * In case the RaceScore found by the `where` argument doesn't exist, create a new RaceScore with this data.
     */
    create: XOR<RaceScoreCreateInput, RaceScoreUncheckedCreateInput>
    /**
     * In case the RaceScore was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RaceScoreUpdateInput, RaceScoreUncheckedUpdateInput>
  }

  /**
   * RaceScore delete
   */
  export type RaceScoreDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
    /**
     * Filter which RaceScore to delete.
     */
    where: RaceScoreWhereUniqueInput
  }

  /**
   * RaceScore deleteMany
   */
  export type RaceScoreDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RaceScores to delete
     */
    where?: RaceScoreWhereInput
    /**
     * Limit how many RaceScores to delete.
     */
    limit?: number
  }

  /**
   * RaceScore without action
   */
  export type RaceScoreDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceScore
     */
    select?: RaceScoreSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RaceScore
     */
    omit?: RaceScoreOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceScoreInclude<ExtArgs> | null
  }


  /**
   * Model PasswordResetToken
   */

  export type AggregatePasswordResetToken = {
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  export type PasswordResetTokenMinAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    expiresAt: Date | null
    used: boolean | null
    createdAt: Date | null
  }

  export type PasswordResetTokenMaxAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    expiresAt: Date | null
    used: boolean | null
    createdAt: Date | null
  }

  export type PasswordResetTokenCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    expiresAt: number
    used: number
    createdAt: number
    _all: number
  }


  export type PasswordResetTokenMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    expiresAt?: true
    used?: true
    createdAt?: true
  }

  export type PasswordResetTokenMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    expiresAt?: true
    used?: true
    createdAt?: true
  }

  export type PasswordResetTokenCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    expiresAt?: true
    used?: true
    createdAt?: true
    _all?: true
  }

  export type PasswordResetTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetToken to aggregate.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PasswordResetTokens
    **/
    _count?: true | PasswordResetTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PasswordResetTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type GetPasswordResetTokenAggregateType<T extends PasswordResetTokenAggregateArgs> = {
        [P in keyof T & keyof AggregatePasswordResetToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePasswordResetToken[P]>
      : GetScalarType<T[P], AggregatePasswordResetToken[P]>
  }




  export type PasswordResetTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithAggregationInput | PasswordResetTokenOrderByWithAggregationInput[]
    by: PasswordResetTokenScalarFieldEnum[] | PasswordResetTokenScalarFieldEnum
    having?: PasswordResetTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PasswordResetTokenCountAggregateInputType | true
    _min?: PasswordResetTokenMinAggregateInputType
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type PasswordResetTokenGroupByOutputType = {
    id: string
    token: string
    userId: string
    expiresAt: Date
    used: boolean
    createdAt: Date
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  type GetPasswordResetTokenGroupByPayload<T extends PasswordResetTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PasswordResetTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PasswordResetTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
            : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
        }
      >
    >


  export type PasswordResetTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    used?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    used?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    used?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    used?: boolean
    createdAt?: boolean
  }

  export type PasswordResetTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token" | "userId" | "expiresAt" | "used" | "createdAt", ExtArgs["result"]["passwordResetToken"]>
  export type PasswordResetTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PasswordResetTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PasswordResetTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PasswordResetToken"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      token: string
      userId: string
      expiresAt: Date
      used: boolean
      createdAt: Date
    }, ExtArgs["result"]["passwordResetToken"]>
    composites: {}
  }

  type PasswordResetTokenGetPayload<S extends boolean | null | undefined | PasswordResetTokenDefaultArgs> = $Result.GetResult<Prisma.$PasswordResetTokenPayload, S>

  type PasswordResetTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PasswordResetTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PasswordResetTokenCountAggregateInputType | true
    }

  export interface PasswordResetTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PasswordResetToken'], meta: { name: 'PasswordResetToken' } }
    /**
     * Find zero or one PasswordResetToken that matches the filter.
     * @param {PasswordResetTokenFindUniqueArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PasswordResetTokenFindUniqueArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PasswordResetToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PasswordResetTokenFindUniqueOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PasswordResetTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PasswordResetToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PasswordResetTokenFindFirstArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PasswordResetToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PasswordResetTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PasswordResetTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany()
     * 
     * // Get first 10 PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PasswordResetTokenFindManyArgs>(args?: SelectSubset<T, PasswordResetTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PasswordResetToken.
     * @param {PasswordResetTokenCreateArgs} args - Arguments to create a PasswordResetToken.
     * @example
     * // Create one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.create({
     *   data: {
     *     // ... data to create a PasswordResetToken
     *   }
     * })
     * 
     */
    create<T extends PasswordResetTokenCreateArgs>(args: SelectSubset<T, PasswordResetTokenCreateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PasswordResetTokens.
     * @param {PasswordResetTokenCreateManyArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PasswordResetTokenCreateManyArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PasswordResetTokens and returns the data saved in the database.
     * @param {PasswordResetTokenCreateManyAndReturnArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PasswordResetTokens and only return the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PasswordResetTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PasswordResetToken.
     * @param {PasswordResetTokenDeleteArgs} args - Arguments to delete one PasswordResetToken.
     * @example
     * // Delete one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.delete({
     *   where: {
     *     // ... filter to delete one PasswordResetToken
     *   }
     * })
     * 
     */
    delete<T extends PasswordResetTokenDeleteArgs>(args: SelectSubset<T, PasswordResetTokenDeleteArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PasswordResetToken.
     * @param {PasswordResetTokenUpdateArgs} args - Arguments to update one PasswordResetToken.
     * @example
     * // Update one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PasswordResetTokenUpdateArgs>(args: SelectSubset<T, PasswordResetTokenUpdateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PasswordResetTokens.
     * @param {PasswordResetTokenDeleteManyArgs} args - Arguments to filter PasswordResetTokens to delete.
     * @example
     * // Delete a few PasswordResetTokens
     * const { count } = await prisma.passwordResetToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PasswordResetTokenDeleteManyArgs>(args?: SelectSubset<T, PasswordResetTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PasswordResetTokenUpdateManyArgs>(args: SelectSubset<T, PasswordResetTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PasswordResetTokens and returns the data updated in the database.
     * @param {PasswordResetTokenUpdateManyAndReturnArgs} args - Arguments to update many PasswordResetTokens.
     * @example
     * // Update many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PasswordResetTokens and only return the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.updateManyAndReturn({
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
    updateManyAndReturn<T extends PasswordResetTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PasswordResetToken.
     * @param {PasswordResetTokenUpsertArgs} args - Arguments to update or create a PasswordResetToken.
     * @example
     * // Update or create a PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.upsert({
     *   create: {
     *     // ... data to create a PasswordResetToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PasswordResetToken we want to update
     *   }
     * })
     */
    upsert<T extends PasswordResetTokenUpsertArgs>(args: SelectSubset<T, PasswordResetTokenUpsertArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenCountArgs} args - Arguments to filter PasswordResetTokens to count.
     * @example
     * // Count the number of PasswordResetTokens
     * const count = await prisma.passwordResetToken.count({
     *   where: {
     *     // ... the filter for the PasswordResetTokens we want to count
     *   }
     * })
    **/
    count<T extends PasswordResetTokenCountArgs>(
      args?: Subset<T, PasswordResetTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PasswordResetTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PasswordResetTokenAggregateArgs>(args: Subset<T, PasswordResetTokenAggregateArgs>): Prisma.PrismaPromise<GetPasswordResetTokenAggregateType<T>>

    /**
     * Group by PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenGroupByArgs} args - Group by arguments.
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
      T extends PasswordResetTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PasswordResetTokenGroupByArgs['orderBy'] }
        : { orderBy?: PasswordResetTokenGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PasswordResetTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPasswordResetTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PasswordResetToken model
   */
  readonly fields: PasswordResetTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PasswordResetToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PasswordResetTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the PasswordResetToken model
   */
  interface PasswordResetTokenFieldRefs {
    readonly id: FieldRef<"PasswordResetToken", 'String'>
    readonly token: FieldRef<"PasswordResetToken", 'String'>
    readonly userId: FieldRef<"PasswordResetToken", 'String'>
    readonly expiresAt: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly used: FieldRef<"PasswordResetToken", 'Boolean'>
    readonly createdAt: FieldRef<"PasswordResetToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PasswordResetToken findUnique
   */
  export type PasswordResetTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findUniqueOrThrow
   */
  export type PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findFirst
   */
  export type PasswordResetTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findFirstOrThrow
   */
  export type PasswordResetTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findMany
   */
  export type PasswordResetTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetTokens to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken create
   */
  export type PasswordResetTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
  }

  /**
   * PasswordResetToken createMany
   */
  export type PasswordResetTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PasswordResetToken createManyAndReturn
   */
  export type PasswordResetTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PasswordResetToken update
   */
  export type PasswordResetTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
    /**
     * Choose, which PasswordResetToken to update.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken updateMany
   */
  export type PasswordResetTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PasswordResetTokens.
     */
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which PasswordResetTokens to update
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to update.
     */
    limit?: number
  }

  /**
   * PasswordResetToken updateManyAndReturn
   */
  export type PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * The data used to update PasswordResetTokens.
     */
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which PasswordResetTokens to update
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PasswordResetToken upsert
   */
  export type PasswordResetTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the PasswordResetToken to update in case it exists.
     */
    where: PasswordResetTokenWhereUniqueInput
    /**
     * In case the PasswordResetToken found by the `where` argument doesn't exist, create a new PasswordResetToken with this data.
     */
    create: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
    /**
     * In case the PasswordResetToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
  }

  /**
   * PasswordResetToken delete
   */
  export type PasswordResetTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter which PasswordResetToken to delete.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken deleteMany
   */
  export type PasswordResetTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetTokens to delete
     */
    where?: PasswordResetTokenWhereInput
    /**
     * Limit how many PasswordResetTokens to delete.
     */
    limit?: number
  }

  /**
   * PasswordResetToken without action
   */
  export type PasswordResetTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PasswordResetToken
     */
    omit?: PasswordResetTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
  }


  /**
   * Model Season
   */

  export type AggregateSeason = {
    _count: SeasonCountAggregateOutputType | null
    _avg: SeasonAvgAggregateOutputType | null
    _sum: SeasonSumAggregateOutputType | null
    _min: SeasonMinAggregateOutputType | null
    _max: SeasonMaxAggregateOutputType | null
  }

  export type SeasonAvgAggregateOutputType = {
    year: number | null
  }

  export type SeasonSumAggregateOutputType = {
    year: number | null
  }

  export type SeasonMinAggregateOutputType = {
    year: number | null
    finishedAt: Date | null
  }

  export type SeasonMaxAggregateOutputType = {
    year: number | null
    finishedAt: Date | null
  }

  export type SeasonCountAggregateOutputType = {
    year: number
    finishedAt: number
    _all: number
  }


  export type SeasonAvgAggregateInputType = {
    year?: true
  }

  export type SeasonSumAggregateInputType = {
    year?: true
  }

  export type SeasonMinAggregateInputType = {
    year?: true
    finishedAt?: true
  }

  export type SeasonMaxAggregateInputType = {
    year?: true
    finishedAt?: true
  }

  export type SeasonCountAggregateInputType = {
    year?: true
    finishedAt?: true
    _all?: true
  }

  export type SeasonAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Season to aggregate.
     */
    where?: SeasonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Seasons to fetch.
     */
    orderBy?: SeasonOrderByWithRelationInput | SeasonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SeasonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Seasons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Seasons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Seasons
    **/
    _count?: true | SeasonCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SeasonAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SeasonSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SeasonMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SeasonMaxAggregateInputType
  }

  export type GetSeasonAggregateType<T extends SeasonAggregateArgs> = {
        [P in keyof T & keyof AggregateSeason]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSeason[P]>
      : GetScalarType<T[P], AggregateSeason[P]>
  }




  export type SeasonGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SeasonWhereInput
    orderBy?: SeasonOrderByWithAggregationInput | SeasonOrderByWithAggregationInput[]
    by: SeasonScalarFieldEnum[] | SeasonScalarFieldEnum
    having?: SeasonScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SeasonCountAggregateInputType | true
    _avg?: SeasonAvgAggregateInputType
    _sum?: SeasonSumAggregateInputType
    _min?: SeasonMinAggregateInputType
    _max?: SeasonMaxAggregateInputType
  }

  export type SeasonGroupByOutputType = {
    year: number
    finishedAt: Date | null
    _count: SeasonCountAggregateOutputType | null
    _avg: SeasonAvgAggregateOutputType | null
    _sum: SeasonSumAggregateOutputType | null
    _min: SeasonMinAggregateOutputType | null
    _max: SeasonMaxAggregateOutputType | null
  }

  type GetSeasonGroupByPayload<T extends SeasonGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SeasonGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SeasonGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SeasonGroupByOutputType[P]>
            : GetScalarType<T[P], SeasonGroupByOutputType[P]>
        }
      >
    >


  export type SeasonSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    year?: boolean
    finishedAt?: boolean
  }, ExtArgs["result"]["season"]>

  export type SeasonSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    year?: boolean
    finishedAt?: boolean
  }, ExtArgs["result"]["season"]>

  export type SeasonSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    year?: boolean
    finishedAt?: boolean
  }, ExtArgs["result"]["season"]>

  export type SeasonSelectScalar = {
    year?: boolean
    finishedAt?: boolean
  }

  export type SeasonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"year" | "finishedAt", ExtArgs["result"]["season"]>

  export type $SeasonPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Season"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      year: number
      finishedAt: Date | null
    }, ExtArgs["result"]["season"]>
    composites: {}
  }

  type SeasonGetPayload<S extends boolean | null | undefined | SeasonDefaultArgs> = $Result.GetResult<Prisma.$SeasonPayload, S>

  type SeasonCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SeasonFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SeasonCountAggregateInputType | true
    }

  export interface SeasonDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Season'], meta: { name: 'Season' } }
    /**
     * Find zero or one Season that matches the filter.
     * @param {SeasonFindUniqueArgs} args - Arguments to find a Season
     * @example
     * // Get one Season
     * const season = await prisma.season.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SeasonFindUniqueArgs>(args: SelectSubset<T, SeasonFindUniqueArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Season that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SeasonFindUniqueOrThrowArgs} args - Arguments to find a Season
     * @example
     * // Get one Season
     * const season = await prisma.season.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SeasonFindUniqueOrThrowArgs>(args: SelectSubset<T, SeasonFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Season that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonFindFirstArgs} args - Arguments to find a Season
     * @example
     * // Get one Season
     * const season = await prisma.season.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SeasonFindFirstArgs>(args?: SelectSubset<T, SeasonFindFirstArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Season that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonFindFirstOrThrowArgs} args - Arguments to find a Season
     * @example
     * // Get one Season
     * const season = await prisma.season.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SeasonFindFirstOrThrowArgs>(args?: SelectSubset<T, SeasonFindFirstOrThrowArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Seasons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Seasons
     * const seasons = await prisma.season.findMany()
     * 
     * // Get first 10 Seasons
     * const seasons = await prisma.season.findMany({ take: 10 })
     * 
     * // Only select the `year`
     * const seasonWithYearOnly = await prisma.season.findMany({ select: { year: true } })
     * 
     */
    findMany<T extends SeasonFindManyArgs>(args?: SelectSubset<T, SeasonFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Season.
     * @param {SeasonCreateArgs} args - Arguments to create a Season.
     * @example
     * // Create one Season
     * const Season = await prisma.season.create({
     *   data: {
     *     // ... data to create a Season
     *   }
     * })
     * 
     */
    create<T extends SeasonCreateArgs>(args: SelectSubset<T, SeasonCreateArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Seasons.
     * @param {SeasonCreateManyArgs} args - Arguments to create many Seasons.
     * @example
     * // Create many Seasons
     * const season = await prisma.season.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SeasonCreateManyArgs>(args?: SelectSubset<T, SeasonCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Seasons and returns the data saved in the database.
     * @param {SeasonCreateManyAndReturnArgs} args - Arguments to create many Seasons.
     * @example
     * // Create many Seasons
     * const season = await prisma.season.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Seasons and only return the `year`
     * const seasonWithYearOnly = await prisma.season.createManyAndReturn({
     *   select: { year: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SeasonCreateManyAndReturnArgs>(args?: SelectSubset<T, SeasonCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Season.
     * @param {SeasonDeleteArgs} args - Arguments to delete one Season.
     * @example
     * // Delete one Season
     * const Season = await prisma.season.delete({
     *   where: {
     *     // ... filter to delete one Season
     *   }
     * })
     * 
     */
    delete<T extends SeasonDeleteArgs>(args: SelectSubset<T, SeasonDeleteArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Season.
     * @param {SeasonUpdateArgs} args - Arguments to update one Season.
     * @example
     * // Update one Season
     * const season = await prisma.season.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SeasonUpdateArgs>(args: SelectSubset<T, SeasonUpdateArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Seasons.
     * @param {SeasonDeleteManyArgs} args - Arguments to filter Seasons to delete.
     * @example
     * // Delete a few Seasons
     * const { count } = await prisma.season.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SeasonDeleteManyArgs>(args?: SelectSubset<T, SeasonDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Seasons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Seasons
     * const season = await prisma.season.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SeasonUpdateManyArgs>(args: SelectSubset<T, SeasonUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Seasons and returns the data updated in the database.
     * @param {SeasonUpdateManyAndReturnArgs} args - Arguments to update many Seasons.
     * @example
     * // Update many Seasons
     * const season = await prisma.season.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Seasons and only return the `year`
     * const seasonWithYearOnly = await prisma.season.updateManyAndReturn({
     *   select: { year: true },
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
    updateManyAndReturn<T extends SeasonUpdateManyAndReturnArgs>(args: SelectSubset<T, SeasonUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Season.
     * @param {SeasonUpsertArgs} args - Arguments to update or create a Season.
     * @example
     * // Update or create a Season
     * const season = await prisma.season.upsert({
     *   create: {
     *     // ... data to create a Season
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Season we want to update
     *   }
     * })
     */
    upsert<T extends SeasonUpsertArgs>(args: SelectSubset<T, SeasonUpsertArgs<ExtArgs>>): Prisma__SeasonClient<$Result.GetResult<Prisma.$SeasonPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Seasons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonCountArgs} args - Arguments to filter Seasons to count.
     * @example
     * // Count the number of Seasons
     * const count = await prisma.season.count({
     *   where: {
     *     // ... the filter for the Seasons we want to count
     *   }
     * })
    **/
    count<T extends SeasonCountArgs>(
      args?: Subset<T, SeasonCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SeasonCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Season.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SeasonAggregateArgs>(args: Subset<T, SeasonAggregateArgs>): Prisma.PrismaPromise<GetSeasonAggregateType<T>>

    /**
     * Group by Season.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SeasonGroupByArgs} args - Group by arguments.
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
      T extends SeasonGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SeasonGroupByArgs['orderBy'] }
        : { orderBy?: SeasonGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SeasonGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeasonGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Season model
   */
  readonly fields: SeasonFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Season.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SeasonClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the Season model
   */
  interface SeasonFieldRefs {
    readonly year: FieldRef<"Season", 'Int'>
    readonly finishedAt: FieldRef<"Season", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Season findUnique
   */
  export type SeasonFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter, which Season to fetch.
     */
    where: SeasonWhereUniqueInput
  }

  /**
   * Season findUniqueOrThrow
   */
  export type SeasonFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter, which Season to fetch.
     */
    where: SeasonWhereUniqueInput
  }

  /**
   * Season findFirst
   */
  export type SeasonFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter, which Season to fetch.
     */
    where?: SeasonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Seasons to fetch.
     */
    orderBy?: SeasonOrderByWithRelationInput | SeasonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Seasons.
     */
    cursor?: SeasonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Seasons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Seasons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Seasons.
     */
    distinct?: SeasonScalarFieldEnum | SeasonScalarFieldEnum[]
  }

  /**
   * Season findFirstOrThrow
   */
  export type SeasonFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter, which Season to fetch.
     */
    where?: SeasonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Seasons to fetch.
     */
    orderBy?: SeasonOrderByWithRelationInput | SeasonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Seasons.
     */
    cursor?: SeasonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Seasons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Seasons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Seasons.
     */
    distinct?: SeasonScalarFieldEnum | SeasonScalarFieldEnum[]
  }

  /**
   * Season findMany
   */
  export type SeasonFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter, which Seasons to fetch.
     */
    where?: SeasonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Seasons to fetch.
     */
    orderBy?: SeasonOrderByWithRelationInput | SeasonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Seasons.
     */
    cursor?: SeasonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Seasons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Seasons.
     */
    skip?: number
    distinct?: SeasonScalarFieldEnum | SeasonScalarFieldEnum[]
  }

  /**
   * Season create
   */
  export type SeasonCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * The data needed to create a Season.
     */
    data: XOR<SeasonCreateInput, SeasonUncheckedCreateInput>
  }

  /**
   * Season createMany
   */
  export type SeasonCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Seasons.
     */
    data: SeasonCreateManyInput | SeasonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Season createManyAndReturn
   */
  export type SeasonCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * The data used to create many Seasons.
     */
    data: SeasonCreateManyInput | SeasonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Season update
   */
  export type SeasonUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * The data needed to update a Season.
     */
    data: XOR<SeasonUpdateInput, SeasonUncheckedUpdateInput>
    /**
     * Choose, which Season to update.
     */
    where: SeasonWhereUniqueInput
  }

  /**
   * Season updateMany
   */
  export type SeasonUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Seasons.
     */
    data: XOR<SeasonUpdateManyMutationInput, SeasonUncheckedUpdateManyInput>
    /**
     * Filter which Seasons to update
     */
    where?: SeasonWhereInput
    /**
     * Limit how many Seasons to update.
     */
    limit?: number
  }

  /**
   * Season updateManyAndReturn
   */
  export type SeasonUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * The data used to update Seasons.
     */
    data: XOR<SeasonUpdateManyMutationInput, SeasonUncheckedUpdateManyInput>
    /**
     * Filter which Seasons to update
     */
    where?: SeasonWhereInput
    /**
     * Limit how many Seasons to update.
     */
    limit?: number
  }

  /**
   * Season upsert
   */
  export type SeasonUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * The filter to search for the Season to update in case it exists.
     */
    where: SeasonWhereUniqueInput
    /**
     * In case the Season found by the `where` argument doesn't exist, create a new Season with this data.
     */
    create: XOR<SeasonCreateInput, SeasonUncheckedCreateInput>
    /**
     * In case the Season was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SeasonUpdateInput, SeasonUncheckedUpdateInput>
  }

  /**
   * Season delete
   */
  export type SeasonDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
    /**
     * Filter which Season to delete.
     */
    where: SeasonWhereUniqueInput
  }

  /**
   * Season deleteMany
   */
  export type SeasonDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Seasons to delete
     */
    where?: SeasonWhereInput
    /**
     * Limit how many Seasons to delete.
     */
    limit?: number
  }

  /**
   * Season without action
   */
  export type SeasonDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Season
     */
    select?: SeasonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Season
     */
    omit?: SeasonOmit<ExtArgs> | null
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


  export const TeamScalarFieldEnum: {
    id: 'id',
    name: 'name',
    color: 'color'
  };

  export type TeamScalarFieldEnum = (typeof TeamScalarFieldEnum)[keyof typeof TeamScalarFieldEnum]


  export const DriverScalarFieldEnum: {
    slug: 'slug',
    name: 'name',
    number: 'number',
    country: 'country',
    active: 'active',
    activeSeason: 'activeSeason',
    teamId: 'teamId',
    color: 'color'
  };

  export type DriverScalarFieldEnum = (typeof DriverScalarFieldEnum)[keyof typeof DriverScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    password: 'password',
    name: 'name',
    isAdmin: 'isAdmin',
    teamId: 'teamId',
    favoriteDriverId: 'favoriteDriverId',
    fastestLapDriverId: 'fastestLapDriverId',
    fastestPitstopTeamId: 'fastestPitstopTeamId',
    mostDotdDriverId: 'mostDotdDriverId',
    mostDnfRange: 'mostDnfRange',
    firstRaceCollision: 'firstRaceCollision',
    firstRaceRain: 'firstRaceRain',
    unlockedSeason: 'unlockedSeason',
    avatar: 'avatar',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VoteScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    driverId: 'driverId',
    raceRound: 'raceRound',
    createdAt: 'createdAt'
  };

  export type VoteScalarFieldEnum = (typeof VoteScalarFieldEnum)[keyof typeof VoteScalarFieldEnum]


  export const SeasonVoteScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    driverId: 'driverId',
    position: 'position',
    season: 'season',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SeasonVoteScalarFieldEnum = (typeof SeasonVoteScalarFieldEnum)[keyof typeof SeasonVoteScalarFieldEnum]


  export const RaceScalarFieldEnum: {
    id: 'id',
    round: 'round',
    name: 'name',
    location: 'location',
    date: 'date',
    circuitId: 'circuitId',
    url: 'url',
    country: 'country',
    trackImage: 'trackImage',
    isTesting: 'isTesting',
    completed: 'completed',
    canceled: 'canceled',
    results: 'results',
    hasSprint: 'hasSprint',
    sprintDate: 'sprintDate',
    sprintCompleted: 'sprintCompleted',
    sprintResults: 'sprintResults',
    actualDotd: 'actualDotd',
    actualDnfCount: 'actualDnfCount',
    actualFastestLap: 'actualFastestLap',
    actualStartCollision: 'actualStartCollision'
  };

  export type RaceScalarFieldEnum = (typeof RaceScalarFieldEnum)[keyof typeof RaceScalarFieldEnum]


  export const RaceExtraVoteScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    raceRound: 'raceRound',
    dotdDriverId: 'dotdDriverId',
    dnfCount: 'dnfCount',
    fastestLapDriverId: 'fastestLapDriverId',
    startCollision: 'startCollision',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RaceExtraVoteScalarFieldEnum = (typeof RaceExtraVoteScalarFieldEnum)[keyof typeof RaceExtraVoteScalarFieldEnum]


  export const RaceScoreScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    raceRound: 'raceRound',
    isSprint: 'isSprint',
    totalPoints: 'totalPoints',
    perfectPredictions: 'perfectPredictions',
    details: 'details',
    createdAt: 'createdAt'
  };

  export type RaceScoreScalarFieldEnum = (typeof RaceScoreScalarFieldEnum)[keyof typeof RaceScoreScalarFieldEnum]


  export const PasswordResetTokenScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    expiresAt: 'expiresAt',
    used: 'used',
    createdAt: 'createdAt'
  };

  export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum]


  export const SeasonScalarFieldEnum: {
    year: 'year',
    finishedAt: 'finishedAt'
  };

  export type SeasonScalarFieldEnum = (typeof SeasonScalarFieldEnum)[keyof typeof SeasonScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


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


  export type TeamWhereInput = {
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    id?: StringFilter<"Team"> | string
    name?: StringFilter<"Team"> | string
    color?: StringNullableFilter<"Team"> | string | null
    users?: UserListRelationFilter
    fastestPitstopUsers?: UserListRelationFilter
    drivers?: DriverListRelationFilter
  }

  export type TeamOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    color?: SortOrderInput | SortOrder
    users?: UserOrderByRelationAggregateInput
    fastestPitstopUsers?: UserOrderByRelationAggregateInput
    drivers?: DriverOrderByRelationAggregateInput
  }

  export type TeamWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: TeamWhereInput | TeamWhereInput[]
    OR?: TeamWhereInput[]
    NOT?: TeamWhereInput | TeamWhereInput[]
    color?: StringNullableFilter<"Team"> | string | null
    users?: UserListRelationFilter
    fastestPitstopUsers?: UserListRelationFilter
    drivers?: DriverListRelationFilter
  }, "id" | "name">

  export type TeamOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    color?: SortOrderInput | SortOrder
    _count?: TeamCountOrderByAggregateInput
    _max?: TeamMaxOrderByAggregateInput
    _min?: TeamMinOrderByAggregateInput
  }

  export type TeamScalarWhereWithAggregatesInput = {
    AND?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    OR?: TeamScalarWhereWithAggregatesInput[]
    NOT?: TeamScalarWhereWithAggregatesInput | TeamScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Team"> | string
    name?: StringWithAggregatesFilter<"Team"> | string
    color?: StringNullableWithAggregatesFilter<"Team"> | string | null
  }

  export type DriverWhereInput = {
    AND?: DriverWhereInput | DriverWhereInput[]
    OR?: DriverWhereInput[]
    NOT?: DriverWhereInput | DriverWhereInput[]
    slug?: StringFilter<"Driver"> | string
    name?: StringFilter<"Driver"> | string
    number?: IntFilter<"Driver"> | number
    country?: StringNullableFilter<"Driver"> | string | null
    active?: BoolFilter<"Driver"> | boolean
    activeSeason?: BoolFilter<"Driver"> | boolean
    teamId?: StringFilter<"Driver"> | string
    color?: StringNullableFilter<"Driver"> | string | null
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    votes?: VoteListRelationFilter
    seasonVotes?: SeasonVoteListRelationFilter
    favorited?: UserListRelationFilter
    fastestLapUsers?: UserListRelationFilter
    mostDotdUsers?: UserListRelationFilter
  }

  export type DriverOrderByWithRelationInput = {
    slug?: SortOrder
    name?: SortOrder
    number?: SortOrder
    country?: SortOrderInput | SortOrder
    active?: SortOrder
    activeSeason?: SortOrder
    teamId?: SortOrder
    color?: SortOrderInput | SortOrder
    team?: TeamOrderByWithRelationInput
    votes?: VoteOrderByRelationAggregateInput
    seasonVotes?: SeasonVoteOrderByRelationAggregateInput
    favorited?: UserOrderByRelationAggregateInput
    fastestLapUsers?: UserOrderByRelationAggregateInput
    mostDotdUsers?: UserOrderByRelationAggregateInput
  }

  export type DriverWhereUniqueInput = Prisma.AtLeast<{
    slug?: string
    AND?: DriverWhereInput | DriverWhereInput[]
    OR?: DriverWhereInput[]
    NOT?: DriverWhereInput | DriverWhereInput[]
    name?: StringFilter<"Driver"> | string
    number?: IntFilter<"Driver"> | number
    country?: StringNullableFilter<"Driver"> | string | null
    active?: BoolFilter<"Driver"> | boolean
    activeSeason?: BoolFilter<"Driver"> | boolean
    teamId?: StringFilter<"Driver"> | string
    color?: StringNullableFilter<"Driver"> | string | null
    team?: XOR<TeamScalarRelationFilter, TeamWhereInput>
    votes?: VoteListRelationFilter
    seasonVotes?: SeasonVoteListRelationFilter
    favorited?: UserListRelationFilter
    fastestLapUsers?: UserListRelationFilter
    mostDotdUsers?: UserListRelationFilter
  }, "slug">

  export type DriverOrderByWithAggregationInput = {
    slug?: SortOrder
    name?: SortOrder
    number?: SortOrder
    country?: SortOrderInput | SortOrder
    active?: SortOrder
    activeSeason?: SortOrder
    teamId?: SortOrder
    color?: SortOrderInput | SortOrder
    _count?: DriverCountOrderByAggregateInput
    _avg?: DriverAvgOrderByAggregateInput
    _max?: DriverMaxOrderByAggregateInput
    _min?: DriverMinOrderByAggregateInput
    _sum?: DriverSumOrderByAggregateInput
  }

  export type DriverScalarWhereWithAggregatesInput = {
    AND?: DriverScalarWhereWithAggregatesInput | DriverScalarWhereWithAggregatesInput[]
    OR?: DriverScalarWhereWithAggregatesInput[]
    NOT?: DriverScalarWhereWithAggregatesInput | DriverScalarWhereWithAggregatesInput[]
    slug?: StringWithAggregatesFilter<"Driver"> | string
    name?: StringWithAggregatesFilter<"Driver"> | string
    number?: IntWithAggregatesFilter<"Driver"> | number
    country?: StringNullableWithAggregatesFilter<"Driver"> | string | null
    active?: BoolWithAggregatesFilter<"Driver"> | boolean
    activeSeason?: BoolWithAggregatesFilter<"Driver"> | boolean
    teamId?: StringWithAggregatesFilter<"Driver"> | string
    color?: StringNullableWithAggregatesFilter<"Driver"> | string | null
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    isAdmin?: BoolFilter<"User"> | boolean
    teamId?: StringNullableFilter<"User"> | string | null
    favoriteDriverId?: StringNullableFilter<"User"> | string | null
    fastestLapDriverId?: StringNullableFilter<"User"> | string | null
    fastestPitstopTeamId?: StringNullableFilter<"User"> | string | null
    mostDotdDriverId?: StringNullableFilter<"User"> | string | null
    mostDnfRange?: StringNullableFilter<"User"> | string | null
    firstRaceCollision?: BoolNullableFilter<"User"> | boolean | null
    firstRaceRain?: BoolNullableFilter<"User"> | boolean | null
    unlockedSeason?: BoolFilter<"User"> | boolean
    avatar?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    team?: XOR<TeamNullableScalarRelationFilter, TeamWhereInput> | null
    favoriteDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    fastestLapDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    fastestPitstopTeam?: XOR<TeamNullableScalarRelationFilter, TeamWhereInput> | null
    mostDotdDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    votes?: VoteListRelationFilter
    seasonVotes?: SeasonVoteListRelationFilter
    raceScores?: RaceScoreListRelationFilter
    raceExtraVotes?: RaceExtraVoteListRelationFilter
    passwordResetTokens?: PasswordResetTokenListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    name?: SortOrderInput | SortOrder
    isAdmin?: SortOrder
    teamId?: SortOrderInput | SortOrder
    favoriteDriverId?: SortOrderInput | SortOrder
    fastestLapDriverId?: SortOrderInput | SortOrder
    fastestPitstopTeamId?: SortOrderInput | SortOrder
    mostDotdDriverId?: SortOrderInput | SortOrder
    mostDnfRange?: SortOrderInput | SortOrder
    firstRaceCollision?: SortOrderInput | SortOrder
    firstRaceRain?: SortOrderInput | SortOrder
    unlockedSeason?: SortOrder
    avatar?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    team?: TeamOrderByWithRelationInput
    favoriteDriver?: DriverOrderByWithRelationInput
    fastestLapDriver?: DriverOrderByWithRelationInput
    fastestPitstopTeam?: TeamOrderByWithRelationInput
    mostDotdDriver?: DriverOrderByWithRelationInput
    votes?: VoteOrderByRelationAggregateInput
    seasonVotes?: SeasonVoteOrderByRelationAggregateInput
    raceScores?: RaceScoreOrderByRelationAggregateInput
    raceExtraVotes?: RaceExtraVoteOrderByRelationAggregateInput
    passwordResetTokens?: PasswordResetTokenOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    isAdmin?: BoolFilter<"User"> | boolean
    teamId?: StringNullableFilter<"User"> | string | null
    favoriteDriverId?: StringNullableFilter<"User"> | string | null
    fastestLapDriverId?: StringNullableFilter<"User"> | string | null
    fastestPitstopTeamId?: StringNullableFilter<"User"> | string | null
    mostDotdDriverId?: StringNullableFilter<"User"> | string | null
    mostDnfRange?: StringNullableFilter<"User"> | string | null
    firstRaceCollision?: BoolNullableFilter<"User"> | boolean | null
    firstRaceRain?: BoolNullableFilter<"User"> | boolean | null
    unlockedSeason?: BoolFilter<"User"> | boolean
    avatar?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    team?: XOR<TeamNullableScalarRelationFilter, TeamWhereInput> | null
    favoriteDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    fastestLapDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    fastestPitstopTeam?: XOR<TeamNullableScalarRelationFilter, TeamWhereInput> | null
    mostDotdDriver?: XOR<DriverNullableScalarRelationFilter, DriverWhereInput> | null
    votes?: VoteListRelationFilter
    seasonVotes?: SeasonVoteListRelationFilter
    raceScores?: RaceScoreListRelationFilter
    raceExtraVotes?: RaceExtraVoteListRelationFilter
    passwordResetTokens?: PasswordResetTokenListRelationFilter
  }, "id" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    name?: SortOrderInput | SortOrder
    isAdmin?: SortOrder
    teamId?: SortOrderInput | SortOrder
    favoriteDriverId?: SortOrderInput | SortOrder
    fastestLapDriverId?: SortOrderInput | SortOrder
    fastestPitstopTeamId?: SortOrderInput | SortOrder
    mostDotdDriverId?: SortOrderInput | SortOrder
    mostDnfRange?: SortOrderInput | SortOrder
    firstRaceCollision?: SortOrderInput | SortOrder
    firstRaceRain?: SortOrderInput | SortOrder
    unlockedSeason?: SortOrder
    avatar?: SortOrderInput | SortOrder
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
    username?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    isAdmin?: BoolWithAggregatesFilter<"User"> | boolean
    teamId?: StringNullableWithAggregatesFilter<"User"> | string | null
    favoriteDriverId?: StringNullableWithAggregatesFilter<"User"> | string | null
    fastestLapDriverId?: StringNullableWithAggregatesFilter<"User"> | string | null
    fastestPitstopTeamId?: StringNullableWithAggregatesFilter<"User"> | string | null
    mostDotdDriverId?: StringNullableWithAggregatesFilter<"User"> | string | null
    mostDnfRange?: StringNullableWithAggregatesFilter<"User"> | string | null
    firstRaceCollision?: BoolNullableWithAggregatesFilter<"User"> | boolean | null
    firstRaceRain?: BoolNullableWithAggregatesFilter<"User"> | boolean | null
    unlockedSeason?: BoolWithAggregatesFilter<"User"> | boolean
    avatar?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type VoteWhereInput = {
    AND?: VoteWhereInput | VoteWhereInput[]
    OR?: VoteWhereInput[]
    NOT?: VoteWhereInput | VoteWhereInput[]
    id?: StringFilter<"Vote"> | string
    userId?: StringFilter<"Vote"> | string
    driverId?: StringFilter<"Vote"> | string
    raceRound?: StringFilter<"Vote"> | string
    createdAt?: DateTimeFilter<"Vote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }

  export type VoteOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    raceRound?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    driver?: DriverOrderByWithRelationInput
  }

  export type VoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VoteWhereInput | VoteWhereInput[]
    OR?: VoteWhereInput[]
    NOT?: VoteWhereInput | VoteWhereInput[]
    userId?: StringFilter<"Vote"> | string
    driverId?: StringFilter<"Vote"> | string
    raceRound?: StringFilter<"Vote"> | string
    createdAt?: DateTimeFilter<"Vote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }, "id">

  export type VoteOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    raceRound?: SortOrder
    createdAt?: SortOrder
    _count?: VoteCountOrderByAggregateInput
    _max?: VoteMaxOrderByAggregateInput
    _min?: VoteMinOrderByAggregateInput
  }

  export type VoteScalarWhereWithAggregatesInput = {
    AND?: VoteScalarWhereWithAggregatesInput | VoteScalarWhereWithAggregatesInput[]
    OR?: VoteScalarWhereWithAggregatesInput[]
    NOT?: VoteScalarWhereWithAggregatesInput | VoteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Vote"> | string
    userId?: StringWithAggregatesFilter<"Vote"> | string
    driverId?: StringWithAggregatesFilter<"Vote"> | string
    raceRound?: StringWithAggregatesFilter<"Vote"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Vote"> | Date | string
  }

  export type SeasonVoteWhereInput = {
    AND?: SeasonVoteWhereInput | SeasonVoteWhereInput[]
    OR?: SeasonVoteWhereInput[]
    NOT?: SeasonVoteWhereInput | SeasonVoteWhereInput[]
    id?: StringFilter<"SeasonVote"> | string
    userId?: StringFilter<"SeasonVote"> | string
    driverId?: StringFilter<"SeasonVote"> | string
    position?: IntFilter<"SeasonVote"> | number
    season?: IntFilter<"SeasonVote"> | number
    createdAt?: DateTimeFilter<"SeasonVote"> | Date | string
    updatedAt?: DateTimeFilter<"SeasonVote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }

  export type SeasonVoteOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    position?: SortOrder
    season?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    driver?: DriverOrderByWithRelationInput
  }

  export type SeasonVoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_position_season?: SeasonVoteUserIdPositionSeasonCompoundUniqueInput
    userId_driverId_season?: SeasonVoteUserIdDriverIdSeasonCompoundUniqueInput
    AND?: SeasonVoteWhereInput | SeasonVoteWhereInput[]
    OR?: SeasonVoteWhereInput[]
    NOT?: SeasonVoteWhereInput | SeasonVoteWhereInput[]
    userId?: StringFilter<"SeasonVote"> | string
    driverId?: StringFilter<"SeasonVote"> | string
    position?: IntFilter<"SeasonVote"> | number
    season?: IntFilter<"SeasonVote"> | number
    createdAt?: DateTimeFilter<"SeasonVote"> | Date | string
    updatedAt?: DateTimeFilter<"SeasonVote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }, "id" | "userId_position_season" | "userId_driverId_season">

  export type SeasonVoteOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    position?: SortOrder
    season?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SeasonVoteCountOrderByAggregateInput
    _avg?: SeasonVoteAvgOrderByAggregateInput
    _max?: SeasonVoteMaxOrderByAggregateInput
    _min?: SeasonVoteMinOrderByAggregateInput
    _sum?: SeasonVoteSumOrderByAggregateInput
  }

  export type SeasonVoteScalarWhereWithAggregatesInput = {
    AND?: SeasonVoteScalarWhereWithAggregatesInput | SeasonVoteScalarWhereWithAggregatesInput[]
    OR?: SeasonVoteScalarWhereWithAggregatesInput[]
    NOT?: SeasonVoteScalarWhereWithAggregatesInput | SeasonVoteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SeasonVote"> | string
    userId?: StringWithAggregatesFilter<"SeasonVote"> | string
    driverId?: StringWithAggregatesFilter<"SeasonVote"> | string
    position?: IntWithAggregatesFilter<"SeasonVote"> | number
    season?: IntWithAggregatesFilter<"SeasonVote"> | number
    createdAt?: DateTimeWithAggregatesFilter<"SeasonVote"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SeasonVote"> | Date | string
  }

  export type RaceWhereInput = {
    AND?: RaceWhereInput | RaceWhereInput[]
    OR?: RaceWhereInput[]
    NOT?: RaceWhereInput | RaceWhereInput[]
    id?: StringFilter<"Race"> | string
    round?: IntFilter<"Race"> | number
    name?: StringFilter<"Race"> | string
    location?: StringFilter<"Race"> | string
    date?: DateTimeFilter<"Race"> | Date | string
    circuitId?: StringNullableFilter<"Race"> | string | null
    url?: StringNullableFilter<"Race"> | string | null
    country?: StringNullableFilter<"Race"> | string | null
    trackImage?: StringNullableFilter<"Race"> | string | null
    isTesting?: BoolFilter<"Race"> | boolean
    completed?: BoolFilter<"Race"> | boolean
    canceled?: BoolFilter<"Race"> | boolean
    results?: StringNullableListFilter<"Race">
    hasSprint?: BoolFilter<"Race"> | boolean
    sprintDate?: DateTimeNullableFilter<"Race"> | Date | string | null
    sprintCompleted?: BoolFilter<"Race"> | boolean
    sprintResults?: StringNullableListFilter<"Race">
    actualDotd?: StringNullableFilter<"Race"> | string | null
    actualDnfCount?: IntNullableFilter<"Race"> | number | null
    actualFastestLap?: StringNullableFilter<"Race"> | string | null
    actualStartCollision?: BoolNullableFilter<"Race"> | boolean | null
    scores?: RaceScoreListRelationFilter
    extraVotes?: RaceExtraVoteListRelationFilter
  }

  export type RaceOrderByWithRelationInput = {
    id?: SortOrder
    round?: SortOrder
    name?: SortOrder
    location?: SortOrder
    date?: SortOrder
    circuitId?: SortOrderInput | SortOrder
    url?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    trackImage?: SortOrderInput | SortOrder
    isTesting?: SortOrder
    completed?: SortOrder
    canceled?: SortOrder
    results?: SortOrder
    hasSprint?: SortOrder
    sprintDate?: SortOrderInput | SortOrder
    sprintCompleted?: SortOrder
    sprintResults?: SortOrder
    actualDotd?: SortOrderInput | SortOrder
    actualDnfCount?: SortOrderInput | SortOrder
    actualFastestLap?: SortOrderInput | SortOrder
    actualStartCollision?: SortOrderInput | SortOrder
    scores?: RaceScoreOrderByRelationAggregateInput
    extraVotes?: RaceExtraVoteOrderByRelationAggregateInput
  }

  export type RaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    round?: number
    AND?: RaceWhereInput | RaceWhereInput[]
    OR?: RaceWhereInput[]
    NOT?: RaceWhereInput | RaceWhereInput[]
    name?: StringFilter<"Race"> | string
    location?: StringFilter<"Race"> | string
    date?: DateTimeFilter<"Race"> | Date | string
    circuitId?: StringNullableFilter<"Race"> | string | null
    url?: StringNullableFilter<"Race"> | string | null
    country?: StringNullableFilter<"Race"> | string | null
    trackImage?: StringNullableFilter<"Race"> | string | null
    isTesting?: BoolFilter<"Race"> | boolean
    completed?: BoolFilter<"Race"> | boolean
    canceled?: BoolFilter<"Race"> | boolean
    results?: StringNullableListFilter<"Race">
    hasSprint?: BoolFilter<"Race"> | boolean
    sprintDate?: DateTimeNullableFilter<"Race"> | Date | string | null
    sprintCompleted?: BoolFilter<"Race"> | boolean
    sprintResults?: StringNullableListFilter<"Race">
    actualDotd?: StringNullableFilter<"Race"> | string | null
    actualDnfCount?: IntNullableFilter<"Race"> | number | null
    actualFastestLap?: StringNullableFilter<"Race"> | string | null
    actualStartCollision?: BoolNullableFilter<"Race"> | boolean | null
    scores?: RaceScoreListRelationFilter
    extraVotes?: RaceExtraVoteListRelationFilter
  }, "id" | "round">

  export type RaceOrderByWithAggregationInput = {
    id?: SortOrder
    round?: SortOrder
    name?: SortOrder
    location?: SortOrder
    date?: SortOrder
    circuitId?: SortOrderInput | SortOrder
    url?: SortOrderInput | SortOrder
    country?: SortOrderInput | SortOrder
    trackImage?: SortOrderInput | SortOrder
    isTesting?: SortOrder
    completed?: SortOrder
    canceled?: SortOrder
    results?: SortOrder
    hasSprint?: SortOrder
    sprintDate?: SortOrderInput | SortOrder
    sprintCompleted?: SortOrder
    sprintResults?: SortOrder
    actualDotd?: SortOrderInput | SortOrder
    actualDnfCount?: SortOrderInput | SortOrder
    actualFastestLap?: SortOrderInput | SortOrder
    actualStartCollision?: SortOrderInput | SortOrder
    _count?: RaceCountOrderByAggregateInput
    _avg?: RaceAvgOrderByAggregateInput
    _max?: RaceMaxOrderByAggregateInput
    _min?: RaceMinOrderByAggregateInput
    _sum?: RaceSumOrderByAggregateInput
  }

  export type RaceScalarWhereWithAggregatesInput = {
    AND?: RaceScalarWhereWithAggregatesInput | RaceScalarWhereWithAggregatesInput[]
    OR?: RaceScalarWhereWithAggregatesInput[]
    NOT?: RaceScalarWhereWithAggregatesInput | RaceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Race"> | string
    round?: IntWithAggregatesFilter<"Race"> | number
    name?: StringWithAggregatesFilter<"Race"> | string
    location?: StringWithAggregatesFilter<"Race"> | string
    date?: DateTimeWithAggregatesFilter<"Race"> | Date | string
    circuitId?: StringNullableWithAggregatesFilter<"Race"> | string | null
    url?: StringNullableWithAggregatesFilter<"Race"> | string | null
    country?: StringNullableWithAggregatesFilter<"Race"> | string | null
    trackImage?: StringNullableWithAggregatesFilter<"Race"> | string | null
    isTesting?: BoolWithAggregatesFilter<"Race"> | boolean
    completed?: BoolWithAggregatesFilter<"Race"> | boolean
    canceled?: BoolWithAggregatesFilter<"Race"> | boolean
    results?: StringNullableListFilter<"Race">
    hasSprint?: BoolWithAggregatesFilter<"Race"> | boolean
    sprintDate?: DateTimeNullableWithAggregatesFilter<"Race"> | Date | string | null
    sprintCompleted?: BoolWithAggregatesFilter<"Race"> | boolean
    sprintResults?: StringNullableListFilter<"Race">
    actualDotd?: StringNullableWithAggregatesFilter<"Race"> | string | null
    actualDnfCount?: IntNullableWithAggregatesFilter<"Race"> | number | null
    actualFastestLap?: StringNullableWithAggregatesFilter<"Race"> | string | null
    actualStartCollision?: BoolNullableWithAggregatesFilter<"Race"> | boolean | null
  }

  export type RaceExtraVoteWhereInput = {
    AND?: RaceExtraVoteWhereInput | RaceExtraVoteWhereInput[]
    OR?: RaceExtraVoteWhereInput[]
    NOT?: RaceExtraVoteWhereInput | RaceExtraVoteWhereInput[]
    id?: StringFilter<"RaceExtraVote"> | string
    userId?: StringFilter<"RaceExtraVote"> | string
    raceRound?: IntFilter<"RaceExtraVote"> | number
    dotdDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    dnfCount?: IntNullableFilter<"RaceExtraVote"> | number | null
    fastestLapDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    startCollision?: BoolNullableFilter<"RaceExtraVote"> | boolean | null
    createdAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
    updatedAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
  }

  export type RaceExtraVoteOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    dotdDriverId?: SortOrderInput | SortOrder
    dnfCount?: SortOrderInput | SortOrder
    fastestLapDriverId?: SortOrderInput | SortOrder
    startCollision?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    race?: RaceOrderByWithRelationInput
  }

  export type RaceExtraVoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_raceRound?: RaceExtraVoteUserIdRaceRoundCompoundUniqueInput
    AND?: RaceExtraVoteWhereInput | RaceExtraVoteWhereInput[]
    OR?: RaceExtraVoteWhereInput[]
    NOT?: RaceExtraVoteWhereInput | RaceExtraVoteWhereInput[]
    userId?: StringFilter<"RaceExtraVote"> | string
    raceRound?: IntFilter<"RaceExtraVote"> | number
    dotdDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    dnfCount?: IntNullableFilter<"RaceExtraVote"> | number | null
    fastestLapDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    startCollision?: BoolNullableFilter<"RaceExtraVote"> | boolean | null
    createdAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
    updatedAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
  }, "id" | "userId_raceRound">

  export type RaceExtraVoteOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    dotdDriverId?: SortOrderInput | SortOrder
    dnfCount?: SortOrderInput | SortOrder
    fastestLapDriverId?: SortOrderInput | SortOrder
    startCollision?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RaceExtraVoteCountOrderByAggregateInput
    _avg?: RaceExtraVoteAvgOrderByAggregateInput
    _max?: RaceExtraVoteMaxOrderByAggregateInput
    _min?: RaceExtraVoteMinOrderByAggregateInput
    _sum?: RaceExtraVoteSumOrderByAggregateInput
  }

  export type RaceExtraVoteScalarWhereWithAggregatesInput = {
    AND?: RaceExtraVoteScalarWhereWithAggregatesInput | RaceExtraVoteScalarWhereWithAggregatesInput[]
    OR?: RaceExtraVoteScalarWhereWithAggregatesInput[]
    NOT?: RaceExtraVoteScalarWhereWithAggregatesInput | RaceExtraVoteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RaceExtraVote"> | string
    userId?: StringWithAggregatesFilter<"RaceExtraVote"> | string
    raceRound?: IntWithAggregatesFilter<"RaceExtraVote"> | number
    dotdDriverId?: StringNullableWithAggregatesFilter<"RaceExtraVote"> | string | null
    dnfCount?: IntNullableWithAggregatesFilter<"RaceExtraVote"> | number | null
    fastestLapDriverId?: StringNullableWithAggregatesFilter<"RaceExtraVote"> | string | null
    startCollision?: BoolNullableWithAggregatesFilter<"RaceExtraVote"> | boolean | null
    createdAt?: DateTimeWithAggregatesFilter<"RaceExtraVote"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"RaceExtraVote"> | Date | string
  }

  export type RaceScoreWhereInput = {
    AND?: RaceScoreWhereInput | RaceScoreWhereInput[]
    OR?: RaceScoreWhereInput[]
    NOT?: RaceScoreWhereInput | RaceScoreWhereInput[]
    id?: StringFilter<"RaceScore"> | string
    userId?: StringFilter<"RaceScore"> | string
    raceRound?: IntFilter<"RaceScore"> | number
    isSprint?: BoolFilter<"RaceScore"> | boolean
    totalPoints?: IntFilter<"RaceScore"> | number
    perfectPredictions?: IntFilter<"RaceScore"> | number
    details?: JsonNullableFilter<"RaceScore">
    createdAt?: DateTimeFilter<"RaceScore"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
  }

  export type RaceScoreOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    isSprint?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    race?: RaceOrderByWithRelationInput
  }

  export type RaceScoreWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_raceRound_isSprint?: RaceScoreUserIdRaceRoundIsSprintCompoundUniqueInput
    AND?: RaceScoreWhereInput | RaceScoreWhereInput[]
    OR?: RaceScoreWhereInput[]
    NOT?: RaceScoreWhereInput | RaceScoreWhereInput[]
    userId?: StringFilter<"RaceScore"> | string
    raceRound?: IntFilter<"RaceScore"> | number
    isSprint?: BoolFilter<"RaceScore"> | boolean
    totalPoints?: IntFilter<"RaceScore"> | number
    perfectPredictions?: IntFilter<"RaceScore"> | number
    details?: JsonNullableFilter<"RaceScore">
    createdAt?: DateTimeFilter<"RaceScore"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
  }, "id" | "userId_raceRound_isSprint">

  export type RaceScoreOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    isSprint?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: RaceScoreCountOrderByAggregateInput
    _avg?: RaceScoreAvgOrderByAggregateInput
    _max?: RaceScoreMaxOrderByAggregateInput
    _min?: RaceScoreMinOrderByAggregateInput
    _sum?: RaceScoreSumOrderByAggregateInput
  }

  export type RaceScoreScalarWhereWithAggregatesInput = {
    AND?: RaceScoreScalarWhereWithAggregatesInput | RaceScoreScalarWhereWithAggregatesInput[]
    OR?: RaceScoreScalarWhereWithAggregatesInput[]
    NOT?: RaceScoreScalarWhereWithAggregatesInput | RaceScoreScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RaceScore"> | string
    userId?: StringWithAggregatesFilter<"RaceScore"> | string
    raceRound?: IntWithAggregatesFilter<"RaceScore"> | number
    isSprint?: BoolWithAggregatesFilter<"RaceScore"> | boolean
    totalPoints?: IntWithAggregatesFilter<"RaceScore"> | number
    perfectPredictions?: IntWithAggregatesFilter<"RaceScore"> | number
    details?: JsonNullableWithAggregatesFilter<"RaceScore">
    createdAt?: DateTimeWithAggregatesFilter<"RaceScore"> | Date | string
  }

  export type PasswordResetTokenWhereInput = {
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    id?: StringFilter<"PasswordResetToken"> | string
    token?: StringFilter<"PasswordResetToken"> | string
    userId?: StringFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used?: BoolFilter<"PasswordResetToken"> | boolean
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type PasswordResetTokenOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    used?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type PasswordResetTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token?: string
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    userId?: StringFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used?: BoolFilter<"PasswordResetToken"> | boolean
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token">

  export type PasswordResetTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    used?: SortOrder
    createdAt?: SortOrder
    _count?: PasswordResetTokenCountOrderByAggregateInput
    _max?: PasswordResetTokenMaxOrderByAggregateInput
    _min?: PasswordResetTokenMinOrderByAggregateInput
  }

  export type PasswordResetTokenScalarWhereWithAggregatesInput = {
    AND?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    OR?: PasswordResetTokenScalarWhereWithAggregatesInput[]
    NOT?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    token?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    userId?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
    used?: BoolWithAggregatesFilter<"PasswordResetToken"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
  }

  export type SeasonWhereInput = {
    AND?: SeasonWhereInput | SeasonWhereInput[]
    OR?: SeasonWhereInput[]
    NOT?: SeasonWhereInput | SeasonWhereInput[]
    year?: IntFilter<"Season"> | number
    finishedAt?: DateTimeNullableFilter<"Season"> | Date | string | null
  }

  export type SeasonOrderByWithRelationInput = {
    year?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
  }

  export type SeasonWhereUniqueInput = Prisma.AtLeast<{
    year?: number
    AND?: SeasonWhereInput | SeasonWhereInput[]
    OR?: SeasonWhereInput[]
    NOT?: SeasonWhereInput | SeasonWhereInput[]
    finishedAt?: DateTimeNullableFilter<"Season"> | Date | string | null
  }, "year">

  export type SeasonOrderByWithAggregationInput = {
    year?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
    _count?: SeasonCountOrderByAggregateInput
    _avg?: SeasonAvgOrderByAggregateInput
    _max?: SeasonMaxOrderByAggregateInput
    _min?: SeasonMinOrderByAggregateInput
    _sum?: SeasonSumOrderByAggregateInput
  }

  export type SeasonScalarWhereWithAggregatesInput = {
    AND?: SeasonScalarWhereWithAggregatesInput | SeasonScalarWhereWithAggregatesInput[]
    OR?: SeasonScalarWhereWithAggregatesInput[]
    NOT?: SeasonScalarWhereWithAggregatesInput | SeasonScalarWhereWithAggregatesInput[]
    year?: IntWithAggregatesFilter<"Season"> | number
    finishedAt?: DateTimeNullableWithAggregatesFilter<"Season"> | Date | string | null
  }

  export type TeamCreateInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserCreateNestedManyWithoutTeamInput
    fastestPitstopUsers?: UserCreateNestedManyWithoutFastestPitstopTeamInput
    drivers?: DriverCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserUncheckedCreateNestedManyWithoutTeamInput
    fastestPitstopUsers?: UserUncheckedCreateNestedManyWithoutFastestPitstopTeamInput
    drivers?: DriverUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUpdateManyWithoutTeamNestedInput
    fastestPitstopUsers?: UserUpdateManyWithoutFastestPitstopTeamNestedInput
    drivers?: DriverUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUncheckedUpdateManyWithoutTeamNestedInput
    fastestPitstopUsers?: UserUncheckedUpdateManyWithoutFastestPitstopTeamNestedInput
    drivers?: DriverUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type TeamCreateManyInput = {
    id?: string
    name: string
    color?: string | null
  }

  export type TeamUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TeamUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DriverCreateInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    votes?: VoteCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUpdateInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    votes?: VoteUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverCreateManyInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
  }

  export type DriverUpdateManyMutationInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DriverUncheckedUpdateManyInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteCreateInput = {
    id?: string
    raceRound: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutVotesInput
    driver: DriverCreateNestedOneWithoutVotesInput
  }

  export type VoteUncheckedCreateInput = {
    id?: string
    userId: string
    driverId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type VoteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVotesNestedInput
    driver?: DriverUpdateOneRequiredWithoutVotesNestedInput
  }

  export type VoteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteCreateManyInput = {
    id?: string
    userId: string
    driverId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type VoteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteCreateInput = {
    id?: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSeasonVotesInput
    driver: DriverCreateNestedOneWithoutSeasonVotesInput
  }

  export type SeasonVoteUncheckedCreateInput = {
    id?: string
    userId: string
    driverId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SeasonVoteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSeasonVotesNestedInput
    driver?: DriverUpdateOneRequiredWithoutSeasonVotesNestedInput
  }

  export type SeasonVoteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteCreateManyInput = {
    id?: string
    userId: string
    driverId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SeasonVoteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceCreateInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    scores?: RaceScoreCreateNestedManyWithoutRaceInput
    extraVotes?: RaceExtraVoteCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    scores?: RaceScoreUncheckedCreateNestedManyWithoutRaceInput
    extraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    scores?: RaceScoreUpdateManyWithoutRaceNestedInput
    extraVotes?: RaceExtraVoteUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    scores?: RaceScoreUncheckedUpdateManyWithoutRaceNestedInput
    extraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type RaceCreateManyInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
  }

  export type RaceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type RaceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
  }

  export type RaceExtraVoteCreateInput = {
    id?: string
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutRaceExtraVotesInput
    race: RaceCreateNestedOneWithoutExtraVotesInput
  }

  export type RaceExtraVoteUncheckedCreateInput = {
    id?: string
    userId: string
    raceRound: number
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceExtraVoteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRaceExtraVotesNestedInput
    race?: RaceUpdateOneRequiredWithoutExtraVotesNestedInput
  }

  export type RaceExtraVoteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteCreateManyInput = {
    id?: string
    userId: string
    raceRound: number
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceExtraVoteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreCreateInput = {
    id?: string
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutRaceScoresInput
    race: RaceCreateNestedOneWithoutScoresInput
  }

  export type RaceScoreUncheckedCreateInput = {
    id?: string
    userId: string
    raceRound: number
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceScoreUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRaceScoresNestedInput
    race?: RaceUpdateOneRequiredWithoutScoresNestedInput
  }

  export type RaceScoreUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreCreateManyInput = {
    id?: string
    userId: string
    raceRound: number
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceScoreUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateInput = {
    id?: string
    token: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutPasswordResetTokensInput
  }

  export type PasswordResetTokenUncheckedCreateInput = {
    id?: string
    token: string
    userId: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
  }

  export type PasswordResetTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPasswordResetTokensNestedInput
  }

  export type PasswordResetTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateManyInput = {
    id?: string
    token: string
    userId: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
  }

  export type PasswordResetTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonCreateInput = {
    year: number
    finishedAt?: Date | string | null
  }

  export type SeasonUncheckedCreateInput = {
    year: number
    finishedAt?: Date | string | null
  }

  export type SeasonUpdateInput = {
    year?: IntFieldUpdateOperationsInput | number
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SeasonUncheckedUpdateInput = {
    year?: IntFieldUpdateOperationsInput | number
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SeasonCreateManyInput = {
    year: number
    finishedAt?: Date | string | null
  }

  export type SeasonUpdateManyMutationInput = {
    year?: IntFieldUpdateOperationsInput | number
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SeasonUncheckedUpdateManyInput = {
    year?: IntFieldUpdateOperationsInput | number
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type DriverListRelationFilter = {
    every?: DriverWhereInput
    some?: DriverWhereInput
    none?: DriverWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DriverOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeamCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    color?: SortOrder
  }

  export type TeamMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    color?: SortOrder
  }

  export type TeamMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    color?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type TeamScalarRelationFilter = {
    is?: TeamWhereInput
    isNot?: TeamWhereInput
  }

  export type VoteListRelationFilter = {
    every?: VoteWhereInput
    some?: VoteWhereInput
    none?: VoteWhereInput
  }

  export type SeasonVoteListRelationFilter = {
    every?: SeasonVoteWhereInput
    some?: SeasonVoteWhereInput
    none?: SeasonVoteWhereInput
  }

  export type VoteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SeasonVoteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DriverCountOrderByAggregateInput = {
    slug?: SortOrder
    name?: SortOrder
    number?: SortOrder
    country?: SortOrder
    active?: SortOrder
    activeSeason?: SortOrder
    teamId?: SortOrder
    color?: SortOrder
  }

  export type DriverAvgOrderByAggregateInput = {
    number?: SortOrder
  }

  export type DriverMaxOrderByAggregateInput = {
    slug?: SortOrder
    name?: SortOrder
    number?: SortOrder
    country?: SortOrder
    active?: SortOrder
    activeSeason?: SortOrder
    teamId?: SortOrder
    color?: SortOrder
  }

  export type DriverMinOrderByAggregateInput = {
    slug?: SortOrder
    name?: SortOrder
    number?: SortOrder
    country?: SortOrder
    active?: SortOrder
    activeSeason?: SortOrder
    teamId?: SortOrder
    color?: SortOrder
  }

  export type DriverSumOrderByAggregateInput = {
    number?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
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

  export type TeamNullableScalarRelationFilter = {
    is?: TeamWhereInput | null
    isNot?: TeamWhereInput | null
  }

  export type DriverNullableScalarRelationFilter = {
    is?: DriverWhereInput | null
    isNot?: DriverWhereInput | null
  }

  export type RaceScoreListRelationFilter = {
    every?: RaceScoreWhereInput
    some?: RaceScoreWhereInput
    none?: RaceScoreWhereInput
  }

  export type RaceExtraVoteListRelationFilter = {
    every?: RaceExtraVoteWhereInput
    some?: RaceExtraVoteWhereInput
    none?: RaceExtraVoteWhereInput
  }

  export type PasswordResetTokenListRelationFilter = {
    every?: PasswordResetTokenWhereInput
    some?: PasswordResetTokenWhereInput
    none?: PasswordResetTokenWhereInput
  }

  export type RaceScoreOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RaceExtraVoteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PasswordResetTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    name?: SortOrder
    isAdmin?: SortOrder
    teamId?: SortOrder
    favoriteDriverId?: SortOrder
    fastestLapDriverId?: SortOrder
    fastestPitstopTeamId?: SortOrder
    mostDotdDriverId?: SortOrder
    mostDnfRange?: SortOrder
    firstRaceCollision?: SortOrder
    firstRaceRain?: SortOrder
    unlockedSeason?: SortOrder
    avatar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    name?: SortOrder
    isAdmin?: SortOrder
    teamId?: SortOrder
    favoriteDriverId?: SortOrder
    fastestLapDriverId?: SortOrder
    fastestPitstopTeamId?: SortOrder
    mostDotdDriverId?: SortOrder
    mostDnfRange?: SortOrder
    firstRaceCollision?: SortOrder
    firstRaceRain?: SortOrder
    unlockedSeason?: SortOrder
    avatar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    name?: SortOrder
    isAdmin?: SortOrder
    teamId?: SortOrder
    favoriteDriverId?: SortOrder
    fastestLapDriverId?: SortOrder
    fastestPitstopTeamId?: SortOrder
    mostDotdDriverId?: SortOrder
    mostDnfRange?: SortOrder
    firstRaceCollision?: SortOrder
    firstRaceRain?: SortOrder
    unlockedSeason?: SortOrder
    avatar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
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

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type DriverScalarRelationFilter = {
    is?: DriverWhereInput
    isNot?: DriverWhereInput
  }

  export type VoteCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    raceRound?: SortOrder
    createdAt?: SortOrder
  }

  export type VoteMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    raceRound?: SortOrder
    createdAt?: SortOrder
  }

  export type VoteMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    raceRound?: SortOrder
    createdAt?: SortOrder
  }

  export type SeasonVoteUserIdPositionSeasonCompoundUniqueInput = {
    userId: string
    position: number
    season: number
  }

  export type SeasonVoteUserIdDriverIdSeasonCompoundUniqueInput = {
    userId: string
    driverId: string
    season: number
  }

  export type SeasonVoteCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    position?: SortOrder
    season?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SeasonVoteAvgOrderByAggregateInput = {
    position?: SortOrder
    season?: SortOrder
  }

  export type SeasonVoteMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    position?: SortOrder
    season?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SeasonVoteMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    driverId?: SortOrder
    position?: SortOrder
    season?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SeasonVoteSumOrderByAggregateInput = {
    position?: SortOrder
    season?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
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

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type RaceCountOrderByAggregateInput = {
    id?: SortOrder
    round?: SortOrder
    name?: SortOrder
    location?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
    url?: SortOrder
    country?: SortOrder
    trackImage?: SortOrder
    isTesting?: SortOrder
    completed?: SortOrder
    canceled?: SortOrder
    results?: SortOrder
    hasSprint?: SortOrder
    sprintDate?: SortOrder
    sprintCompleted?: SortOrder
    sprintResults?: SortOrder
    actualDotd?: SortOrder
    actualDnfCount?: SortOrder
    actualFastestLap?: SortOrder
    actualStartCollision?: SortOrder
  }

  export type RaceAvgOrderByAggregateInput = {
    round?: SortOrder
    actualDnfCount?: SortOrder
  }

  export type RaceMaxOrderByAggregateInput = {
    id?: SortOrder
    round?: SortOrder
    name?: SortOrder
    location?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
    url?: SortOrder
    country?: SortOrder
    trackImage?: SortOrder
    isTesting?: SortOrder
    completed?: SortOrder
    canceled?: SortOrder
    hasSprint?: SortOrder
    sprintDate?: SortOrder
    sprintCompleted?: SortOrder
    actualDotd?: SortOrder
    actualDnfCount?: SortOrder
    actualFastestLap?: SortOrder
    actualStartCollision?: SortOrder
  }

  export type RaceMinOrderByAggregateInput = {
    id?: SortOrder
    round?: SortOrder
    name?: SortOrder
    location?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
    url?: SortOrder
    country?: SortOrder
    trackImage?: SortOrder
    isTesting?: SortOrder
    completed?: SortOrder
    canceled?: SortOrder
    hasSprint?: SortOrder
    sprintDate?: SortOrder
    sprintCompleted?: SortOrder
    actualDotd?: SortOrder
    actualDnfCount?: SortOrder
    actualFastestLap?: SortOrder
    actualStartCollision?: SortOrder
  }

  export type RaceSumOrderByAggregateInput = {
    round?: SortOrder
    actualDnfCount?: SortOrder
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

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type RaceScalarRelationFilter = {
    is?: RaceWhereInput
    isNot?: RaceWhereInput
  }

  export type RaceExtraVoteUserIdRaceRoundCompoundUniqueInput = {
    userId: string
    raceRound: number
  }

  export type RaceExtraVoteCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    dotdDriverId?: SortOrder
    dnfCount?: SortOrder
    fastestLapDriverId?: SortOrder
    startCollision?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RaceExtraVoteAvgOrderByAggregateInput = {
    raceRound?: SortOrder
    dnfCount?: SortOrder
  }

  export type RaceExtraVoteMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    dotdDriverId?: SortOrder
    dnfCount?: SortOrder
    fastestLapDriverId?: SortOrder
    startCollision?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RaceExtraVoteMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    dotdDriverId?: SortOrder
    dnfCount?: SortOrder
    fastestLapDriverId?: SortOrder
    startCollision?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RaceExtraVoteSumOrderByAggregateInput = {
    raceRound?: SortOrder
    dnfCount?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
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

  export type RaceScoreUserIdRaceRoundIsSprintCompoundUniqueInput = {
    userId: string
    raceRound: number
    isSprint: boolean
  }

  export type RaceScoreCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    isSprint?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type RaceScoreAvgOrderByAggregateInput = {
    raceRound?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
  }

  export type RaceScoreMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    isSprint?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
    createdAt?: SortOrder
  }

  export type RaceScoreMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    raceRound?: SortOrder
    isSprint?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
    createdAt?: SortOrder
  }

  export type RaceScoreSumOrderByAggregateInput = {
    raceRound?: SortOrder
    totalPoints?: SortOrder
    perfectPredictions?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type PasswordResetTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    used?: SortOrder
    createdAt?: SortOrder
  }

  export type PasswordResetTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    used?: SortOrder
    createdAt?: SortOrder
  }

  export type PasswordResetTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    used?: SortOrder
    createdAt?: SortOrder
  }

  export type SeasonCountOrderByAggregateInput = {
    year?: SortOrder
    finishedAt?: SortOrder
  }

  export type SeasonAvgOrderByAggregateInput = {
    year?: SortOrder
  }

  export type SeasonMaxOrderByAggregateInput = {
    year?: SortOrder
    finishedAt?: SortOrder
  }

  export type SeasonMinOrderByAggregateInput = {
    year?: SortOrder
    finishedAt?: SortOrder
  }

  export type SeasonSumOrderByAggregateInput = {
    year?: SortOrder
  }

  export type UserCreateNestedManyWithoutTeamInput = {
    create?: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput> | UserCreateWithoutTeamInput[] | UserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTeamInput | UserCreateOrConnectWithoutTeamInput[]
    createMany?: UserCreateManyTeamInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutFastestPitstopTeamInput = {
    create?: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput> | UserCreateWithoutFastestPitstopTeamInput[] | UserUncheckedCreateWithoutFastestPitstopTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestPitstopTeamInput | UserCreateOrConnectWithoutFastestPitstopTeamInput[]
    createMany?: UserCreateManyFastestPitstopTeamInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type DriverCreateNestedManyWithoutTeamInput = {
    create?: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput> | DriverCreateWithoutTeamInput[] | DriverUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: DriverCreateOrConnectWithoutTeamInput | DriverCreateOrConnectWithoutTeamInput[]
    createMany?: DriverCreateManyTeamInputEnvelope
    connect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput> | UserCreateWithoutTeamInput[] | UserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTeamInput | UserCreateOrConnectWithoutTeamInput[]
    createMany?: UserCreateManyTeamInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutFastestPitstopTeamInput = {
    create?: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput> | UserCreateWithoutFastestPitstopTeamInput[] | UserUncheckedCreateWithoutFastestPitstopTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestPitstopTeamInput | UserCreateOrConnectWithoutFastestPitstopTeamInput[]
    createMany?: UserCreateManyFastestPitstopTeamInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type DriverUncheckedCreateNestedManyWithoutTeamInput = {
    create?: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput> | DriverCreateWithoutTeamInput[] | DriverUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: DriverCreateOrConnectWithoutTeamInput | DriverCreateOrConnectWithoutTeamInput[]
    createMany?: DriverCreateManyTeamInputEnvelope
    connect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UserUpdateManyWithoutTeamNestedInput = {
    create?: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput> | UserCreateWithoutTeamInput[] | UserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTeamInput | UserCreateOrConnectWithoutTeamInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutTeamInput | UserUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: UserCreateManyTeamInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutTeamInput | UserUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: UserUpdateManyWithWhereWithoutTeamInput | UserUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUpdateManyWithoutFastestPitstopTeamNestedInput = {
    create?: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput> | UserCreateWithoutFastestPitstopTeamInput[] | UserUncheckedCreateWithoutFastestPitstopTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestPitstopTeamInput | UserCreateOrConnectWithoutFastestPitstopTeamInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFastestPitstopTeamInput | UserUpsertWithWhereUniqueWithoutFastestPitstopTeamInput[]
    createMany?: UserCreateManyFastestPitstopTeamInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFastestPitstopTeamInput | UserUpdateWithWhereUniqueWithoutFastestPitstopTeamInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFastestPitstopTeamInput | UserUpdateManyWithWhereWithoutFastestPitstopTeamInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type DriverUpdateManyWithoutTeamNestedInput = {
    create?: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput> | DriverCreateWithoutTeamInput[] | DriverUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: DriverCreateOrConnectWithoutTeamInput | DriverCreateOrConnectWithoutTeamInput[]
    upsert?: DriverUpsertWithWhereUniqueWithoutTeamInput | DriverUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: DriverCreateManyTeamInputEnvelope
    set?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    disconnect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    delete?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    connect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    update?: DriverUpdateWithWhereUniqueWithoutTeamInput | DriverUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: DriverUpdateManyWithWhereWithoutTeamInput | DriverUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: DriverScalarWhereInput | DriverScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput> | UserCreateWithoutTeamInput[] | UserUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutTeamInput | UserCreateOrConnectWithoutTeamInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutTeamInput | UserUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: UserCreateManyTeamInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutTeamInput | UserUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: UserUpdateManyWithWhereWithoutTeamInput | UserUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutFastestPitstopTeamNestedInput = {
    create?: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput> | UserCreateWithoutFastestPitstopTeamInput[] | UserUncheckedCreateWithoutFastestPitstopTeamInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestPitstopTeamInput | UserCreateOrConnectWithoutFastestPitstopTeamInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFastestPitstopTeamInput | UserUpsertWithWhereUniqueWithoutFastestPitstopTeamInput[]
    createMany?: UserCreateManyFastestPitstopTeamInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFastestPitstopTeamInput | UserUpdateWithWhereUniqueWithoutFastestPitstopTeamInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFastestPitstopTeamInput | UserUpdateManyWithWhereWithoutFastestPitstopTeamInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type DriverUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput> | DriverCreateWithoutTeamInput[] | DriverUncheckedCreateWithoutTeamInput[]
    connectOrCreate?: DriverCreateOrConnectWithoutTeamInput | DriverCreateOrConnectWithoutTeamInput[]
    upsert?: DriverUpsertWithWhereUniqueWithoutTeamInput | DriverUpsertWithWhereUniqueWithoutTeamInput[]
    createMany?: DriverCreateManyTeamInputEnvelope
    set?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    disconnect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    delete?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    connect?: DriverWhereUniqueInput | DriverWhereUniqueInput[]
    update?: DriverUpdateWithWhereUniqueWithoutTeamInput | DriverUpdateWithWhereUniqueWithoutTeamInput[]
    updateMany?: DriverUpdateManyWithWhereWithoutTeamInput | DriverUpdateManyWithWhereWithoutTeamInput[]
    deleteMany?: DriverScalarWhereInput | DriverScalarWhereInput[]
  }

  export type TeamCreateNestedOneWithoutDriversInput = {
    create?: XOR<TeamCreateWithoutDriversInput, TeamUncheckedCreateWithoutDriversInput>
    connectOrCreate?: TeamCreateOrConnectWithoutDriversInput
    connect?: TeamWhereUniqueInput
  }

  export type VoteCreateNestedManyWithoutDriverInput = {
    create?: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput> | VoteCreateWithoutDriverInput[] | VoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutDriverInput | VoteCreateOrConnectWithoutDriverInput[]
    createMany?: VoteCreateManyDriverInputEnvelope
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
  }

  export type SeasonVoteCreateNestedManyWithoutDriverInput = {
    create?: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput> | SeasonVoteCreateWithoutDriverInput[] | SeasonVoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutDriverInput | SeasonVoteCreateOrConnectWithoutDriverInput[]
    createMany?: SeasonVoteCreateManyDriverInputEnvelope
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutFavoriteDriverInput = {
    create?: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput> | UserCreateWithoutFavoriteDriverInput[] | UserUncheckedCreateWithoutFavoriteDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteDriverInput | UserCreateOrConnectWithoutFavoriteDriverInput[]
    createMany?: UserCreateManyFavoriteDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutFastestLapDriverInput = {
    create?: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput> | UserCreateWithoutFastestLapDriverInput[] | UserUncheckedCreateWithoutFastestLapDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestLapDriverInput | UserCreateOrConnectWithoutFastestLapDriverInput[]
    createMany?: UserCreateManyFastestLapDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutMostDotdDriverInput = {
    create?: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput> | UserCreateWithoutMostDotdDriverInput[] | UserUncheckedCreateWithoutMostDotdDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutMostDotdDriverInput | UserCreateOrConnectWithoutMostDotdDriverInput[]
    createMany?: UserCreateManyMostDotdDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type VoteUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput> | VoteCreateWithoutDriverInput[] | VoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutDriverInput | VoteCreateOrConnectWithoutDriverInput[]
    createMany?: VoteCreateManyDriverInputEnvelope
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
  }

  export type SeasonVoteUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput> | SeasonVoteCreateWithoutDriverInput[] | SeasonVoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutDriverInput | SeasonVoteCreateOrConnectWithoutDriverInput[]
    createMany?: SeasonVoteCreateManyDriverInputEnvelope
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutFavoriteDriverInput = {
    create?: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput> | UserCreateWithoutFavoriteDriverInput[] | UserUncheckedCreateWithoutFavoriteDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteDriverInput | UserCreateOrConnectWithoutFavoriteDriverInput[]
    createMany?: UserCreateManyFavoriteDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutFastestLapDriverInput = {
    create?: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput> | UserCreateWithoutFastestLapDriverInput[] | UserUncheckedCreateWithoutFastestLapDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestLapDriverInput | UserCreateOrConnectWithoutFastestLapDriverInput[]
    createMany?: UserCreateManyFastestLapDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutMostDotdDriverInput = {
    create?: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput> | UserCreateWithoutMostDotdDriverInput[] | UserUncheckedCreateWithoutMostDotdDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutMostDotdDriverInput | UserCreateOrConnectWithoutMostDotdDriverInput[]
    createMany?: UserCreateManyMostDotdDriverInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type TeamUpdateOneRequiredWithoutDriversNestedInput = {
    create?: XOR<TeamCreateWithoutDriversInput, TeamUncheckedCreateWithoutDriversInput>
    connectOrCreate?: TeamCreateOrConnectWithoutDriversInput
    upsert?: TeamUpsertWithoutDriversInput
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutDriversInput, TeamUpdateWithoutDriversInput>, TeamUncheckedUpdateWithoutDriversInput>
  }

  export type VoteUpdateManyWithoutDriverNestedInput = {
    create?: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput> | VoteCreateWithoutDriverInput[] | VoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutDriverInput | VoteCreateOrConnectWithoutDriverInput[]
    upsert?: VoteUpsertWithWhereUniqueWithoutDriverInput | VoteUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: VoteCreateManyDriverInputEnvelope
    set?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    disconnect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    delete?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    update?: VoteUpdateWithWhereUniqueWithoutDriverInput | VoteUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: VoteUpdateManyWithWhereWithoutDriverInput | VoteUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: VoteScalarWhereInput | VoteScalarWhereInput[]
  }

  export type SeasonVoteUpdateManyWithoutDriverNestedInput = {
    create?: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput> | SeasonVoteCreateWithoutDriverInput[] | SeasonVoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutDriverInput | SeasonVoteCreateOrConnectWithoutDriverInput[]
    upsert?: SeasonVoteUpsertWithWhereUniqueWithoutDriverInput | SeasonVoteUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: SeasonVoteCreateManyDriverInputEnvelope
    set?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    disconnect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    delete?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    update?: SeasonVoteUpdateWithWhereUniqueWithoutDriverInput | SeasonVoteUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: SeasonVoteUpdateManyWithWhereWithoutDriverInput | SeasonVoteUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
  }

  export type UserUpdateManyWithoutFavoriteDriverNestedInput = {
    create?: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput> | UserCreateWithoutFavoriteDriverInput[] | UserUncheckedCreateWithoutFavoriteDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteDriverInput | UserCreateOrConnectWithoutFavoriteDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFavoriteDriverInput | UserUpsertWithWhereUniqueWithoutFavoriteDriverInput[]
    createMany?: UserCreateManyFavoriteDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFavoriteDriverInput | UserUpdateWithWhereUniqueWithoutFavoriteDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFavoriteDriverInput | UserUpdateManyWithWhereWithoutFavoriteDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUpdateManyWithoutFastestLapDriverNestedInput = {
    create?: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput> | UserCreateWithoutFastestLapDriverInput[] | UserUncheckedCreateWithoutFastestLapDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestLapDriverInput | UserCreateOrConnectWithoutFastestLapDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFastestLapDriverInput | UserUpsertWithWhereUniqueWithoutFastestLapDriverInput[]
    createMany?: UserCreateManyFastestLapDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFastestLapDriverInput | UserUpdateWithWhereUniqueWithoutFastestLapDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFastestLapDriverInput | UserUpdateManyWithWhereWithoutFastestLapDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUpdateManyWithoutMostDotdDriverNestedInput = {
    create?: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput> | UserCreateWithoutMostDotdDriverInput[] | UserUncheckedCreateWithoutMostDotdDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutMostDotdDriverInput | UserCreateOrConnectWithoutMostDotdDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutMostDotdDriverInput | UserUpsertWithWhereUniqueWithoutMostDotdDriverInput[]
    createMany?: UserCreateManyMostDotdDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutMostDotdDriverInput | UserUpdateWithWhereUniqueWithoutMostDotdDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutMostDotdDriverInput | UserUpdateManyWithWhereWithoutMostDotdDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type VoteUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput> | VoteCreateWithoutDriverInput[] | VoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutDriverInput | VoteCreateOrConnectWithoutDriverInput[]
    upsert?: VoteUpsertWithWhereUniqueWithoutDriverInput | VoteUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: VoteCreateManyDriverInputEnvelope
    set?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    disconnect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    delete?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    update?: VoteUpdateWithWhereUniqueWithoutDriverInput | VoteUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: VoteUpdateManyWithWhereWithoutDriverInput | VoteUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: VoteScalarWhereInput | VoteScalarWhereInput[]
  }

  export type SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput> | SeasonVoteCreateWithoutDriverInput[] | SeasonVoteUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutDriverInput | SeasonVoteCreateOrConnectWithoutDriverInput[]
    upsert?: SeasonVoteUpsertWithWhereUniqueWithoutDriverInput | SeasonVoteUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: SeasonVoteCreateManyDriverInputEnvelope
    set?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    disconnect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    delete?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    update?: SeasonVoteUpdateWithWhereUniqueWithoutDriverInput | SeasonVoteUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: SeasonVoteUpdateManyWithWhereWithoutDriverInput | SeasonVoteUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput = {
    create?: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput> | UserCreateWithoutFavoriteDriverInput[] | UserUncheckedCreateWithoutFavoriteDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFavoriteDriverInput | UserCreateOrConnectWithoutFavoriteDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFavoriteDriverInput | UserUpsertWithWhereUniqueWithoutFavoriteDriverInput[]
    createMany?: UserCreateManyFavoriteDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFavoriteDriverInput | UserUpdateWithWhereUniqueWithoutFavoriteDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFavoriteDriverInput | UserUpdateManyWithWhereWithoutFavoriteDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput = {
    create?: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput> | UserCreateWithoutFastestLapDriverInput[] | UserUncheckedCreateWithoutFastestLapDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutFastestLapDriverInput | UserCreateOrConnectWithoutFastestLapDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutFastestLapDriverInput | UserUpsertWithWhereUniqueWithoutFastestLapDriverInput[]
    createMany?: UserCreateManyFastestLapDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutFastestLapDriverInput | UserUpdateWithWhereUniqueWithoutFastestLapDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutFastestLapDriverInput | UserUpdateManyWithWhereWithoutFastestLapDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput = {
    create?: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput> | UserCreateWithoutMostDotdDriverInput[] | UserUncheckedCreateWithoutMostDotdDriverInput[]
    connectOrCreate?: UserCreateOrConnectWithoutMostDotdDriverInput | UserCreateOrConnectWithoutMostDotdDriverInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutMostDotdDriverInput | UserUpsertWithWhereUniqueWithoutMostDotdDriverInput[]
    createMany?: UserCreateManyMostDotdDriverInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutMostDotdDriverInput | UserUpdateWithWhereUniqueWithoutMostDotdDriverInput[]
    updateMany?: UserUpdateManyWithWhereWithoutMostDotdDriverInput | UserUpdateManyWithWhereWithoutMostDotdDriverInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type TeamCreateNestedOneWithoutUsersInput = {
    create?: XOR<TeamCreateWithoutUsersInput, TeamUncheckedCreateWithoutUsersInput>
    connectOrCreate?: TeamCreateOrConnectWithoutUsersInput
    connect?: TeamWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutFavoritedInput = {
    create?: XOR<DriverCreateWithoutFavoritedInput, DriverUncheckedCreateWithoutFavoritedInput>
    connectOrCreate?: DriverCreateOrConnectWithoutFavoritedInput
    connect?: DriverWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutFastestLapUsersInput = {
    create?: XOR<DriverCreateWithoutFastestLapUsersInput, DriverUncheckedCreateWithoutFastestLapUsersInput>
    connectOrCreate?: DriverCreateOrConnectWithoutFastestLapUsersInput
    connect?: DriverWhereUniqueInput
  }

  export type TeamCreateNestedOneWithoutFastestPitstopUsersInput = {
    create?: XOR<TeamCreateWithoutFastestPitstopUsersInput, TeamUncheckedCreateWithoutFastestPitstopUsersInput>
    connectOrCreate?: TeamCreateOrConnectWithoutFastestPitstopUsersInput
    connect?: TeamWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutMostDotdUsersInput = {
    create?: XOR<DriverCreateWithoutMostDotdUsersInput, DriverUncheckedCreateWithoutMostDotdUsersInput>
    connectOrCreate?: DriverCreateOrConnectWithoutMostDotdUsersInput
    connect?: DriverWhereUniqueInput
  }

  export type VoteCreateNestedManyWithoutUserInput = {
    create?: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput> | VoteCreateWithoutUserInput[] | VoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutUserInput | VoteCreateOrConnectWithoutUserInput[]
    createMany?: VoteCreateManyUserInputEnvelope
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
  }

  export type SeasonVoteCreateNestedManyWithoutUserInput = {
    create?: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput> | SeasonVoteCreateWithoutUserInput[] | SeasonVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutUserInput | SeasonVoteCreateOrConnectWithoutUserInput[]
    createMany?: SeasonVoteCreateManyUserInputEnvelope
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
  }

  export type RaceScoreCreateNestedManyWithoutUserInput = {
    create?: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput> | RaceScoreCreateWithoutUserInput[] | RaceScoreUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutUserInput | RaceScoreCreateOrConnectWithoutUserInput[]
    createMany?: RaceScoreCreateManyUserInputEnvelope
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
  }

  export type RaceExtraVoteCreateNestedManyWithoutUserInput = {
    create?: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput> | RaceExtraVoteCreateWithoutUserInput[] | RaceExtraVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutUserInput | RaceExtraVoteCreateOrConnectWithoutUserInput[]
    createMany?: RaceExtraVoteCreateManyUserInputEnvelope
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
  }

  export type PasswordResetTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type VoteUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput> | VoteCreateWithoutUserInput[] | VoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutUserInput | VoteCreateOrConnectWithoutUserInput[]
    createMany?: VoteCreateManyUserInputEnvelope
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
  }

  export type SeasonVoteUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput> | SeasonVoteCreateWithoutUserInput[] | SeasonVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutUserInput | SeasonVoteCreateOrConnectWithoutUserInput[]
    createMany?: SeasonVoteCreateManyUserInputEnvelope
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
  }

  export type RaceScoreUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput> | RaceScoreCreateWithoutUserInput[] | RaceScoreUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutUserInput | RaceScoreCreateOrConnectWithoutUserInput[]
    createMany?: RaceScoreCreateManyUserInputEnvelope
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
  }

  export type RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput> | RaceExtraVoteCreateWithoutUserInput[] | RaceExtraVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutUserInput | RaceExtraVoteCreateOrConnectWithoutUserInput[]
    createMany?: RaceExtraVoteCreateManyUserInputEnvelope
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
  }

  export type PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TeamUpdateOneWithoutUsersNestedInput = {
    create?: XOR<TeamCreateWithoutUsersInput, TeamUncheckedCreateWithoutUsersInput>
    connectOrCreate?: TeamCreateOrConnectWithoutUsersInput
    upsert?: TeamUpsertWithoutUsersInput
    disconnect?: TeamWhereInput | boolean
    delete?: TeamWhereInput | boolean
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutUsersInput, TeamUpdateWithoutUsersInput>, TeamUncheckedUpdateWithoutUsersInput>
  }

  export type DriverUpdateOneWithoutFavoritedNestedInput = {
    create?: XOR<DriverCreateWithoutFavoritedInput, DriverUncheckedCreateWithoutFavoritedInput>
    connectOrCreate?: DriverCreateOrConnectWithoutFavoritedInput
    upsert?: DriverUpsertWithoutFavoritedInput
    disconnect?: DriverWhereInput | boolean
    delete?: DriverWhereInput | boolean
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutFavoritedInput, DriverUpdateWithoutFavoritedInput>, DriverUncheckedUpdateWithoutFavoritedInput>
  }

  export type DriverUpdateOneWithoutFastestLapUsersNestedInput = {
    create?: XOR<DriverCreateWithoutFastestLapUsersInput, DriverUncheckedCreateWithoutFastestLapUsersInput>
    connectOrCreate?: DriverCreateOrConnectWithoutFastestLapUsersInput
    upsert?: DriverUpsertWithoutFastestLapUsersInput
    disconnect?: DriverWhereInput | boolean
    delete?: DriverWhereInput | boolean
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutFastestLapUsersInput, DriverUpdateWithoutFastestLapUsersInput>, DriverUncheckedUpdateWithoutFastestLapUsersInput>
  }

  export type TeamUpdateOneWithoutFastestPitstopUsersNestedInput = {
    create?: XOR<TeamCreateWithoutFastestPitstopUsersInput, TeamUncheckedCreateWithoutFastestPitstopUsersInput>
    connectOrCreate?: TeamCreateOrConnectWithoutFastestPitstopUsersInput
    upsert?: TeamUpsertWithoutFastestPitstopUsersInput
    disconnect?: TeamWhereInput | boolean
    delete?: TeamWhereInput | boolean
    connect?: TeamWhereUniqueInput
    update?: XOR<XOR<TeamUpdateToOneWithWhereWithoutFastestPitstopUsersInput, TeamUpdateWithoutFastestPitstopUsersInput>, TeamUncheckedUpdateWithoutFastestPitstopUsersInput>
  }

  export type DriverUpdateOneWithoutMostDotdUsersNestedInput = {
    create?: XOR<DriverCreateWithoutMostDotdUsersInput, DriverUncheckedCreateWithoutMostDotdUsersInput>
    connectOrCreate?: DriverCreateOrConnectWithoutMostDotdUsersInput
    upsert?: DriverUpsertWithoutMostDotdUsersInput
    disconnect?: DriverWhereInput | boolean
    delete?: DriverWhereInput | boolean
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutMostDotdUsersInput, DriverUpdateWithoutMostDotdUsersInput>, DriverUncheckedUpdateWithoutMostDotdUsersInput>
  }

  export type VoteUpdateManyWithoutUserNestedInput = {
    create?: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput> | VoteCreateWithoutUserInput[] | VoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutUserInput | VoteCreateOrConnectWithoutUserInput[]
    upsert?: VoteUpsertWithWhereUniqueWithoutUserInput | VoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VoteCreateManyUserInputEnvelope
    set?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    disconnect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    delete?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    update?: VoteUpdateWithWhereUniqueWithoutUserInput | VoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VoteUpdateManyWithWhereWithoutUserInput | VoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VoteScalarWhereInput | VoteScalarWhereInput[]
  }

  export type SeasonVoteUpdateManyWithoutUserNestedInput = {
    create?: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput> | SeasonVoteCreateWithoutUserInput[] | SeasonVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutUserInput | SeasonVoteCreateOrConnectWithoutUserInput[]
    upsert?: SeasonVoteUpsertWithWhereUniqueWithoutUserInput | SeasonVoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SeasonVoteCreateManyUserInputEnvelope
    set?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    disconnect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    delete?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    update?: SeasonVoteUpdateWithWhereUniqueWithoutUserInput | SeasonVoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SeasonVoteUpdateManyWithWhereWithoutUserInput | SeasonVoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
  }

  export type RaceScoreUpdateManyWithoutUserNestedInput = {
    create?: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput> | RaceScoreCreateWithoutUserInput[] | RaceScoreUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutUserInput | RaceScoreCreateOrConnectWithoutUserInput[]
    upsert?: RaceScoreUpsertWithWhereUniqueWithoutUserInput | RaceScoreUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RaceScoreCreateManyUserInputEnvelope
    set?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    disconnect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    delete?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    update?: RaceScoreUpdateWithWhereUniqueWithoutUserInput | RaceScoreUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RaceScoreUpdateManyWithWhereWithoutUserInput | RaceScoreUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
  }

  export type RaceExtraVoteUpdateManyWithoutUserNestedInput = {
    create?: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput> | RaceExtraVoteCreateWithoutUserInput[] | RaceExtraVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutUserInput | RaceExtraVoteCreateOrConnectWithoutUserInput[]
    upsert?: RaceExtraVoteUpsertWithWhereUniqueWithoutUserInput | RaceExtraVoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RaceExtraVoteCreateManyUserInputEnvelope
    set?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    disconnect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    delete?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    update?: RaceExtraVoteUpdateWithWhereUniqueWithoutUserInput | RaceExtraVoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RaceExtraVoteUpdateManyWithWhereWithoutUserInput | RaceExtraVoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
  }

  export type PasswordResetTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type VoteUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput> | VoteCreateWithoutUserInput[] | VoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoteCreateOrConnectWithoutUserInput | VoteCreateOrConnectWithoutUserInput[]
    upsert?: VoteUpsertWithWhereUniqueWithoutUserInput | VoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VoteCreateManyUserInputEnvelope
    set?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    disconnect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    delete?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    connect?: VoteWhereUniqueInput | VoteWhereUniqueInput[]
    update?: VoteUpdateWithWhereUniqueWithoutUserInput | VoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VoteUpdateManyWithWhereWithoutUserInput | VoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VoteScalarWhereInput | VoteScalarWhereInput[]
  }

  export type SeasonVoteUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput> | SeasonVoteCreateWithoutUserInput[] | SeasonVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SeasonVoteCreateOrConnectWithoutUserInput | SeasonVoteCreateOrConnectWithoutUserInput[]
    upsert?: SeasonVoteUpsertWithWhereUniqueWithoutUserInput | SeasonVoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SeasonVoteCreateManyUserInputEnvelope
    set?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    disconnect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    delete?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    connect?: SeasonVoteWhereUniqueInput | SeasonVoteWhereUniqueInput[]
    update?: SeasonVoteUpdateWithWhereUniqueWithoutUserInput | SeasonVoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SeasonVoteUpdateManyWithWhereWithoutUserInput | SeasonVoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
  }

  export type RaceScoreUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput> | RaceScoreCreateWithoutUserInput[] | RaceScoreUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutUserInput | RaceScoreCreateOrConnectWithoutUserInput[]
    upsert?: RaceScoreUpsertWithWhereUniqueWithoutUserInput | RaceScoreUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RaceScoreCreateManyUserInputEnvelope
    set?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    disconnect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    delete?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    update?: RaceScoreUpdateWithWhereUniqueWithoutUserInput | RaceScoreUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RaceScoreUpdateManyWithWhereWithoutUserInput | RaceScoreUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
  }

  export type RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput> | RaceExtraVoteCreateWithoutUserInput[] | RaceExtraVoteUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutUserInput | RaceExtraVoteCreateOrConnectWithoutUserInput[]
    upsert?: RaceExtraVoteUpsertWithWhereUniqueWithoutUserInput | RaceExtraVoteUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RaceExtraVoteCreateManyUserInputEnvelope
    set?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    disconnect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    delete?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    update?: RaceExtraVoteUpdateWithWhereUniqueWithoutUserInput | RaceExtraVoteUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RaceExtraVoteUpdateManyWithWhereWithoutUserInput | RaceExtraVoteUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutVotesInput = {
    create?: XOR<UserCreateWithoutVotesInput, UserUncheckedCreateWithoutVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVotesInput
    connect?: UserWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutVotesInput = {
    create?: XOR<DriverCreateWithoutVotesInput, DriverUncheckedCreateWithoutVotesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutVotesInput
    connect?: DriverWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutVotesNestedInput = {
    create?: XOR<UserCreateWithoutVotesInput, UserUncheckedCreateWithoutVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVotesInput
    upsert?: UserUpsertWithoutVotesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutVotesInput, UserUpdateWithoutVotesInput>, UserUncheckedUpdateWithoutVotesInput>
  }

  export type DriverUpdateOneRequiredWithoutVotesNestedInput = {
    create?: XOR<DriverCreateWithoutVotesInput, DriverUncheckedCreateWithoutVotesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutVotesInput
    upsert?: DriverUpsertWithoutVotesInput
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutVotesInput, DriverUpdateWithoutVotesInput>, DriverUncheckedUpdateWithoutVotesInput>
  }

  export type UserCreateNestedOneWithoutSeasonVotesInput = {
    create?: XOR<UserCreateWithoutSeasonVotesInput, UserUncheckedCreateWithoutSeasonVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutSeasonVotesInput
    connect?: UserWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutSeasonVotesInput = {
    create?: XOR<DriverCreateWithoutSeasonVotesInput, DriverUncheckedCreateWithoutSeasonVotesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutSeasonVotesInput
    connect?: DriverWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSeasonVotesNestedInput = {
    create?: XOR<UserCreateWithoutSeasonVotesInput, UserUncheckedCreateWithoutSeasonVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutSeasonVotesInput
    upsert?: UserUpsertWithoutSeasonVotesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSeasonVotesInput, UserUpdateWithoutSeasonVotesInput>, UserUncheckedUpdateWithoutSeasonVotesInput>
  }

  export type DriverUpdateOneRequiredWithoutSeasonVotesNestedInput = {
    create?: XOR<DriverCreateWithoutSeasonVotesInput, DriverUncheckedCreateWithoutSeasonVotesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutSeasonVotesInput
    upsert?: DriverUpsertWithoutSeasonVotesInput
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutSeasonVotesInput, DriverUpdateWithoutSeasonVotesInput>, DriverUncheckedUpdateWithoutSeasonVotesInput>
  }

  export type RaceCreateresultsInput = {
    set: string[]
  }

  export type RaceCreatesprintResultsInput = {
    set: string[]
  }

  export type RaceScoreCreateNestedManyWithoutRaceInput = {
    create?: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput> | RaceScoreCreateWithoutRaceInput[] | RaceScoreUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutRaceInput | RaceScoreCreateOrConnectWithoutRaceInput[]
    createMany?: RaceScoreCreateManyRaceInputEnvelope
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
  }

  export type RaceExtraVoteCreateNestedManyWithoutRaceInput = {
    create?: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput> | RaceExtraVoteCreateWithoutRaceInput[] | RaceExtraVoteUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutRaceInput | RaceExtraVoteCreateOrConnectWithoutRaceInput[]
    createMany?: RaceExtraVoteCreateManyRaceInputEnvelope
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
  }

  export type RaceScoreUncheckedCreateNestedManyWithoutRaceInput = {
    create?: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput> | RaceScoreCreateWithoutRaceInput[] | RaceScoreUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutRaceInput | RaceScoreCreateOrConnectWithoutRaceInput[]
    createMany?: RaceScoreCreateManyRaceInputEnvelope
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
  }

  export type RaceExtraVoteUncheckedCreateNestedManyWithoutRaceInput = {
    create?: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput> | RaceExtraVoteCreateWithoutRaceInput[] | RaceExtraVoteUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutRaceInput | RaceExtraVoteCreateOrConnectWithoutRaceInput[]
    createMany?: RaceExtraVoteCreateManyRaceInputEnvelope
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
  }

  export type RaceUpdateresultsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type RaceUpdatesprintResultsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RaceScoreUpdateManyWithoutRaceNestedInput = {
    create?: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput> | RaceScoreCreateWithoutRaceInput[] | RaceScoreUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutRaceInput | RaceScoreCreateOrConnectWithoutRaceInput[]
    upsert?: RaceScoreUpsertWithWhereUniqueWithoutRaceInput | RaceScoreUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: RaceScoreCreateManyRaceInputEnvelope
    set?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    disconnect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    delete?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    update?: RaceScoreUpdateWithWhereUniqueWithoutRaceInput | RaceScoreUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: RaceScoreUpdateManyWithWhereWithoutRaceInput | RaceScoreUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
  }

  export type RaceExtraVoteUpdateManyWithoutRaceNestedInput = {
    create?: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput> | RaceExtraVoteCreateWithoutRaceInput[] | RaceExtraVoteUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutRaceInput | RaceExtraVoteCreateOrConnectWithoutRaceInput[]
    upsert?: RaceExtraVoteUpsertWithWhereUniqueWithoutRaceInput | RaceExtraVoteUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: RaceExtraVoteCreateManyRaceInputEnvelope
    set?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    disconnect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    delete?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    update?: RaceExtraVoteUpdateWithWhereUniqueWithoutRaceInput | RaceExtraVoteUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: RaceExtraVoteUpdateManyWithWhereWithoutRaceInput | RaceExtraVoteUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
  }

  export type RaceScoreUncheckedUpdateManyWithoutRaceNestedInput = {
    create?: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput> | RaceScoreCreateWithoutRaceInput[] | RaceScoreUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceScoreCreateOrConnectWithoutRaceInput | RaceScoreCreateOrConnectWithoutRaceInput[]
    upsert?: RaceScoreUpsertWithWhereUniqueWithoutRaceInput | RaceScoreUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: RaceScoreCreateManyRaceInputEnvelope
    set?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    disconnect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    delete?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    connect?: RaceScoreWhereUniqueInput | RaceScoreWhereUniqueInput[]
    update?: RaceScoreUpdateWithWhereUniqueWithoutRaceInput | RaceScoreUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: RaceScoreUpdateManyWithWhereWithoutRaceInput | RaceScoreUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
  }

  export type RaceExtraVoteUncheckedUpdateManyWithoutRaceNestedInput = {
    create?: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput> | RaceExtraVoteCreateWithoutRaceInput[] | RaceExtraVoteUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: RaceExtraVoteCreateOrConnectWithoutRaceInput | RaceExtraVoteCreateOrConnectWithoutRaceInput[]
    upsert?: RaceExtraVoteUpsertWithWhereUniqueWithoutRaceInput | RaceExtraVoteUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: RaceExtraVoteCreateManyRaceInputEnvelope
    set?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    disconnect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    delete?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    connect?: RaceExtraVoteWhereUniqueInput | RaceExtraVoteWhereUniqueInput[]
    update?: RaceExtraVoteUpdateWithWhereUniqueWithoutRaceInput | RaceExtraVoteUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: RaceExtraVoteUpdateManyWithWhereWithoutRaceInput | RaceExtraVoteUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutRaceExtraVotesInput = {
    create?: XOR<UserCreateWithoutRaceExtraVotesInput, UserUncheckedCreateWithoutRaceExtraVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRaceExtraVotesInput
    connect?: UserWhereUniqueInput
  }

  export type RaceCreateNestedOneWithoutExtraVotesInput = {
    create?: XOR<RaceCreateWithoutExtraVotesInput, RaceUncheckedCreateWithoutExtraVotesInput>
    connectOrCreate?: RaceCreateOrConnectWithoutExtraVotesInput
    connect?: RaceWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutRaceExtraVotesNestedInput = {
    create?: XOR<UserCreateWithoutRaceExtraVotesInput, UserUncheckedCreateWithoutRaceExtraVotesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRaceExtraVotesInput
    upsert?: UserUpsertWithoutRaceExtraVotesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRaceExtraVotesInput, UserUpdateWithoutRaceExtraVotesInput>, UserUncheckedUpdateWithoutRaceExtraVotesInput>
  }

  export type RaceUpdateOneRequiredWithoutExtraVotesNestedInput = {
    create?: XOR<RaceCreateWithoutExtraVotesInput, RaceUncheckedCreateWithoutExtraVotesInput>
    connectOrCreate?: RaceCreateOrConnectWithoutExtraVotesInput
    upsert?: RaceUpsertWithoutExtraVotesInput
    connect?: RaceWhereUniqueInput
    update?: XOR<XOR<RaceUpdateToOneWithWhereWithoutExtraVotesInput, RaceUpdateWithoutExtraVotesInput>, RaceUncheckedUpdateWithoutExtraVotesInput>
  }

  export type UserCreateNestedOneWithoutRaceScoresInput = {
    create?: XOR<UserCreateWithoutRaceScoresInput, UserUncheckedCreateWithoutRaceScoresInput>
    connectOrCreate?: UserCreateOrConnectWithoutRaceScoresInput
    connect?: UserWhereUniqueInput
  }

  export type RaceCreateNestedOneWithoutScoresInput = {
    create?: XOR<RaceCreateWithoutScoresInput, RaceUncheckedCreateWithoutScoresInput>
    connectOrCreate?: RaceCreateOrConnectWithoutScoresInput
    connect?: RaceWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutRaceScoresNestedInput = {
    create?: XOR<UserCreateWithoutRaceScoresInput, UserUncheckedCreateWithoutRaceScoresInput>
    connectOrCreate?: UserCreateOrConnectWithoutRaceScoresInput
    upsert?: UserUpsertWithoutRaceScoresInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRaceScoresInput, UserUpdateWithoutRaceScoresInput>, UserUncheckedUpdateWithoutRaceScoresInput>
  }

  export type RaceUpdateOneRequiredWithoutScoresNestedInput = {
    create?: XOR<RaceCreateWithoutScoresInput, RaceUncheckedCreateWithoutScoresInput>
    connectOrCreate?: RaceCreateOrConnectWithoutScoresInput
    upsert?: RaceUpsertWithoutScoresInput
    connect?: RaceWhereUniqueInput
    update?: XOR<XOR<RaceUpdateToOneWithWhereWithoutScoresInput, RaceUpdateWithoutScoresInput>, RaceUncheckedUpdateWithoutScoresInput>
  }

  export type UserCreateNestedOneWithoutPasswordResetTokensInput = {
    create?: XOR<UserCreateWithoutPasswordResetTokensInput, UserUncheckedCreateWithoutPasswordResetTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutPasswordResetTokensInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutPasswordResetTokensNestedInput = {
    create?: XOR<UserCreateWithoutPasswordResetTokensInput, UserUncheckedCreateWithoutPasswordResetTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutPasswordResetTokensInput
    upsert?: UserUpsertWithoutPasswordResetTokensInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPasswordResetTokensInput, UserUpdateWithoutPasswordResetTokensInput>, UserUncheckedUpdateWithoutPasswordResetTokensInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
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

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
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

  export type UserCreateWithoutTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutTeamInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput>
  }

  export type UserCreateManyTeamInputEnvelope = {
    data: UserCreateManyTeamInput | UserCreateManyTeamInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutFastestPitstopTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFastestPitstopTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFastestPitstopTeamInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput>
  }

  export type UserCreateManyFastestPitstopTeamInputEnvelope = {
    data: UserCreateManyFastestPitstopTeamInput | UserCreateManyFastestPitstopTeamInput[]
    skipDuplicates?: boolean
  }

  export type DriverCreateWithoutTeamInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    votes?: VoteCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateWithoutTeamInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverCreateOrConnectWithoutTeamInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput>
  }

  export type DriverCreateManyTeamInputEnvelope = {
    data: DriverCreateManyTeamInput | DriverCreateManyTeamInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutTeamInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutTeamInput, UserUncheckedUpdateWithoutTeamInput>
    create: XOR<UserCreateWithoutTeamInput, UserUncheckedCreateWithoutTeamInput>
  }

  export type UserUpdateWithWhereUniqueWithoutTeamInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutTeamInput, UserUncheckedUpdateWithoutTeamInput>
  }

  export type UserUpdateManyWithWhereWithoutTeamInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutTeamInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    isAdmin?: BoolFilter<"User"> | boolean
    teamId?: StringNullableFilter<"User"> | string | null
    favoriteDriverId?: StringNullableFilter<"User"> | string | null
    fastestLapDriverId?: StringNullableFilter<"User"> | string | null
    fastestPitstopTeamId?: StringNullableFilter<"User"> | string | null
    mostDotdDriverId?: StringNullableFilter<"User"> | string | null
    mostDnfRange?: StringNullableFilter<"User"> | string | null
    firstRaceCollision?: BoolNullableFilter<"User"> | boolean | null
    firstRaceRain?: BoolNullableFilter<"User"> | boolean | null
    unlockedSeason?: BoolFilter<"User"> | boolean
    avatar?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserUpsertWithWhereUniqueWithoutFastestPitstopTeamInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutFastestPitstopTeamInput, UserUncheckedUpdateWithoutFastestPitstopTeamInput>
    create: XOR<UserCreateWithoutFastestPitstopTeamInput, UserUncheckedCreateWithoutFastestPitstopTeamInput>
  }

  export type UserUpdateWithWhereUniqueWithoutFastestPitstopTeamInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutFastestPitstopTeamInput, UserUncheckedUpdateWithoutFastestPitstopTeamInput>
  }

  export type UserUpdateManyWithWhereWithoutFastestPitstopTeamInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutFastestPitstopTeamInput>
  }

  export type DriverUpsertWithWhereUniqueWithoutTeamInput = {
    where: DriverWhereUniqueInput
    update: XOR<DriverUpdateWithoutTeamInput, DriverUncheckedUpdateWithoutTeamInput>
    create: XOR<DriverCreateWithoutTeamInput, DriverUncheckedCreateWithoutTeamInput>
  }

  export type DriverUpdateWithWhereUniqueWithoutTeamInput = {
    where: DriverWhereUniqueInput
    data: XOR<DriverUpdateWithoutTeamInput, DriverUncheckedUpdateWithoutTeamInput>
  }

  export type DriverUpdateManyWithWhereWithoutTeamInput = {
    where: DriverScalarWhereInput
    data: XOR<DriverUpdateManyMutationInput, DriverUncheckedUpdateManyWithoutTeamInput>
  }

  export type DriverScalarWhereInput = {
    AND?: DriverScalarWhereInput | DriverScalarWhereInput[]
    OR?: DriverScalarWhereInput[]
    NOT?: DriverScalarWhereInput | DriverScalarWhereInput[]
    slug?: StringFilter<"Driver"> | string
    name?: StringFilter<"Driver"> | string
    number?: IntFilter<"Driver"> | number
    country?: StringNullableFilter<"Driver"> | string | null
    active?: BoolFilter<"Driver"> | boolean
    activeSeason?: BoolFilter<"Driver"> | boolean
    teamId?: StringFilter<"Driver"> | string
    color?: StringNullableFilter<"Driver"> | string | null
  }

  export type TeamCreateWithoutDriversInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserCreateNestedManyWithoutTeamInput
    fastestPitstopUsers?: UserCreateNestedManyWithoutFastestPitstopTeamInput
  }

  export type TeamUncheckedCreateWithoutDriversInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserUncheckedCreateNestedManyWithoutTeamInput
    fastestPitstopUsers?: UserUncheckedCreateNestedManyWithoutFastestPitstopTeamInput
  }

  export type TeamCreateOrConnectWithoutDriversInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutDriversInput, TeamUncheckedCreateWithoutDriversInput>
  }

  export type VoteCreateWithoutDriverInput = {
    id?: string
    raceRound: string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutVotesInput
  }

  export type VoteUncheckedCreateWithoutDriverInput = {
    id?: string
    userId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type VoteCreateOrConnectWithoutDriverInput = {
    where: VoteWhereUniqueInput
    create: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput>
  }

  export type VoteCreateManyDriverInputEnvelope = {
    data: VoteCreateManyDriverInput | VoteCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type SeasonVoteCreateWithoutDriverInput = {
    id?: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSeasonVotesInput
  }

  export type SeasonVoteUncheckedCreateWithoutDriverInput = {
    id?: string
    userId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SeasonVoteCreateOrConnectWithoutDriverInput = {
    where: SeasonVoteWhereUniqueInput
    create: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput>
  }

  export type SeasonVoteCreateManyDriverInputEnvelope = {
    data: SeasonVoteCreateManyDriverInput | SeasonVoteCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutFavoriteDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFavoriteDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFavoriteDriverInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput>
  }

  export type UserCreateManyFavoriteDriverInputEnvelope = {
    data: UserCreateManyFavoriteDriverInput | UserCreateManyFavoriteDriverInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutFastestLapDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutFastestLapDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutFastestLapDriverInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput>
  }

  export type UserCreateManyFastestLapDriverInputEnvelope = {
    data: UserCreateManyFastestLapDriverInput | UserCreateManyFastestLapDriverInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutMostDotdDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutMostDotdDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutMostDotdDriverInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput>
  }

  export type UserCreateManyMostDotdDriverInputEnvelope = {
    data: UserCreateManyMostDotdDriverInput | UserCreateManyMostDotdDriverInput[]
    skipDuplicates?: boolean
  }

  export type TeamUpsertWithoutDriversInput = {
    update: XOR<TeamUpdateWithoutDriversInput, TeamUncheckedUpdateWithoutDriversInput>
    create: XOR<TeamCreateWithoutDriversInput, TeamUncheckedCreateWithoutDriversInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutDriversInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutDriversInput, TeamUncheckedUpdateWithoutDriversInput>
  }

  export type TeamUpdateWithoutDriversInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUpdateManyWithoutTeamNestedInput
    fastestPitstopUsers?: UserUpdateManyWithoutFastestPitstopTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutDriversInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUncheckedUpdateManyWithoutTeamNestedInput
    fastestPitstopUsers?: UserUncheckedUpdateManyWithoutFastestPitstopTeamNestedInput
  }

  export type VoteUpsertWithWhereUniqueWithoutDriverInput = {
    where: VoteWhereUniqueInput
    update: XOR<VoteUpdateWithoutDriverInput, VoteUncheckedUpdateWithoutDriverInput>
    create: XOR<VoteCreateWithoutDriverInput, VoteUncheckedCreateWithoutDriverInput>
  }

  export type VoteUpdateWithWhereUniqueWithoutDriverInput = {
    where: VoteWhereUniqueInput
    data: XOR<VoteUpdateWithoutDriverInput, VoteUncheckedUpdateWithoutDriverInput>
  }

  export type VoteUpdateManyWithWhereWithoutDriverInput = {
    where: VoteScalarWhereInput
    data: XOR<VoteUpdateManyMutationInput, VoteUncheckedUpdateManyWithoutDriverInput>
  }

  export type VoteScalarWhereInput = {
    AND?: VoteScalarWhereInput | VoteScalarWhereInput[]
    OR?: VoteScalarWhereInput[]
    NOT?: VoteScalarWhereInput | VoteScalarWhereInput[]
    id?: StringFilter<"Vote"> | string
    userId?: StringFilter<"Vote"> | string
    driverId?: StringFilter<"Vote"> | string
    raceRound?: StringFilter<"Vote"> | string
    createdAt?: DateTimeFilter<"Vote"> | Date | string
  }

  export type SeasonVoteUpsertWithWhereUniqueWithoutDriverInput = {
    where: SeasonVoteWhereUniqueInput
    update: XOR<SeasonVoteUpdateWithoutDriverInput, SeasonVoteUncheckedUpdateWithoutDriverInput>
    create: XOR<SeasonVoteCreateWithoutDriverInput, SeasonVoteUncheckedCreateWithoutDriverInput>
  }

  export type SeasonVoteUpdateWithWhereUniqueWithoutDriverInput = {
    where: SeasonVoteWhereUniqueInput
    data: XOR<SeasonVoteUpdateWithoutDriverInput, SeasonVoteUncheckedUpdateWithoutDriverInput>
  }

  export type SeasonVoteUpdateManyWithWhereWithoutDriverInput = {
    where: SeasonVoteScalarWhereInput
    data: XOR<SeasonVoteUpdateManyMutationInput, SeasonVoteUncheckedUpdateManyWithoutDriverInput>
  }

  export type SeasonVoteScalarWhereInput = {
    AND?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
    OR?: SeasonVoteScalarWhereInput[]
    NOT?: SeasonVoteScalarWhereInput | SeasonVoteScalarWhereInput[]
    id?: StringFilter<"SeasonVote"> | string
    userId?: StringFilter<"SeasonVote"> | string
    driverId?: StringFilter<"SeasonVote"> | string
    position?: IntFilter<"SeasonVote"> | number
    season?: IntFilter<"SeasonVote"> | number
    createdAt?: DateTimeFilter<"SeasonVote"> | Date | string
    updatedAt?: DateTimeFilter<"SeasonVote"> | Date | string
  }

  export type UserUpsertWithWhereUniqueWithoutFavoriteDriverInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutFavoriteDriverInput, UserUncheckedUpdateWithoutFavoriteDriverInput>
    create: XOR<UserCreateWithoutFavoriteDriverInput, UserUncheckedCreateWithoutFavoriteDriverInput>
  }

  export type UserUpdateWithWhereUniqueWithoutFavoriteDriverInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutFavoriteDriverInput, UserUncheckedUpdateWithoutFavoriteDriverInput>
  }

  export type UserUpdateManyWithWhereWithoutFavoriteDriverInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutFavoriteDriverInput>
  }

  export type UserUpsertWithWhereUniqueWithoutFastestLapDriverInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutFastestLapDriverInput, UserUncheckedUpdateWithoutFastestLapDriverInput>
    create: XOR<UserCreateWithoutFastestLapDriverInput, UserUncheckedCreateWithoutFastestLapDriverInput>
  }

  export type UserUpdateWithWhereUniqueWithoutFastestLapDriverInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutFastestLapDriverInput, UserUncheckedUpdateWithoutFastestLapDriverInput>
  }

  export type UserUpdateManyWithWhereWithoutFastestLapDriverInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutFastestLapDriverInput>
  }

  export type UserUpsertWithWhereUniqueWithoutMostDotdDriverInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutMostDotdDriverInput, UserUncheckedUpdateWithoutMostDotdDriverInput>
    create: XOR<UserCreateWithoutMostDotdDriverInput, UserUncheckedCreateWithoutMostDotdDriverInput>
  }

  export type UserUpdateWithWhereUniqueWithoutMostDotdDriverInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutMostDotdDriverInput, UserUncheckedUpdateWithoutMostDotdDriverInput>
  }

  export type UserUpdateManyWithWhereWithoutMostDotdDriverInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutMostDotdDriverInput>
  }

  export type TeamCreateWithoutUsersInput = {
    id?: string
    name: string
    color?: string | null
    fastestPitstopUsers?: UserCreateNestedManyWithoutFastestPitstopTeamInput
    drivers?: DriverCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutUsersInput = {
    id?: string
    name: string
    color?: string | null
    fastestPitstopUsers?: UserUncheckedCreateNestedManyWithoutFastestPitstopTeamInput
    drivers?: DriverUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutUsersInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutUsersInput, TeamUncheckedCreateWithoutUsersInput>
  }

  export type DriverCreateWithoutFavoritedInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    votes?: VoteCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateWithoutFavoritedInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverCreateOrConnectWithoutFavoritedInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutFavoritedInput, DriverUncheckedCreateWithoutFavoritedInput>
  }

  export type DriverCreateWithoutFastestLapUsersInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    votes?: VoteCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateWithoutFastestLapUsersInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverCreateOrConnectWithoutFastestLapUsersInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutFastestLapUsersInput, DriverUncheckedCreateWithoutFastestLapUsersInput>
  }

  export type TeamCreateWithoutFastestPitstopUsersInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserCreateNestedManyWithoutTeamInput
    drivers?: DriverCreateNestedManyWithoutTeamInput
  }

  export type TeamUncheckedCreateWithoutFastestPitstopUsersInput = {
    id?: string
    name: string
    color?: string | null
    users?: UserUncheckedCreateNestedManyWithoutTeamInput
    drivers?: DriverUncheckedCreateNestedManyWithoutTeamInput
  }

  export type TeamCreateOrConnectWithoutFastestPitstopUsersInput = {
    where: TeamWhereUniqueInput
    create: XOR<TeamCreateWithoutFastestPitstopUsersInput, TeamUncheckedCreateWithoutFastestPitstopUsersInput>
  }

  export type DriverCreateWithoutMostDotdUsersInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    votes?: VoteCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
  }

  export type DriverUncheckedCreateWithoutMostDotdUsersInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
  }

  export type DriverCreateOrConnectWithoutMostDotdUsersInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutMostDotdUsersInput, DriverUncheckedCreateWithoutMostDotdUsersInput>
  }

  export type VoteCreateWithoutUserInput = {
    id?: string
    raceRound: string
    createdAt?: Date | string
    driver: DriverCreateNestedOneWithoutVotesInput
  }

  export type VoteUncheckedCreateWithoutUserInput = {
    id?: string
    driverId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type VoteCreateOrConnectWithoutUserInput = {
    where: VoteWhereUniqueInput
    create: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput>
  }

  export type VoteCreateManyUserInputEnvelope = {
    data: VoteCreateManyUserInput | VoteCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SeasonVoteCreateWithoutUserInput = {
    id?: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    driver: DriverCreateNestedOneWithoutSeasonVotesInput
  }

  export type SeasonVoteUncheckedCreateWithoutUserInput = {
    id?: string
    driverId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SeasonVoteCreateOrConnectWithoutUserInput = {
    where: SeasonVoteWhereUniqueInput
    create: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput>
  }

  export type SeasonVoteCreateManyUserInputEnvelope = {
    data: SeasonVoteCreateManyUserInput | SeasonVoteCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RaceScoreCreateWithoutUserInput = {
    id?: string
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    race: RaceCreateNestedOneWithoutScoresInput
  }

  export type RaceScoreUncheckedCreateWithoutUserInput = {
    id?: string
    raceRound: number
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceScoreCreateOrConnectWithoutUserInput = {
    where: RaceScoreWhereUniqueInput
    create: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput>
  }

  export type RaceScoreCreateManyUserInputEnvelope = {
    data: RaceScoreCreateManyUserInput | RaceScoreCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RaceExtraVoteCreateWithoutUserInput = {
    id?: string
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
    race: RaceCreateNestedOneWithoutExtraVotesInput
  }

  export type RaceExtraVoteUncheckedCreateWithoutUserInput = {
    id?: string
    raceRound: number
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceExtraVoteCreateOrConnectWithoutUserInput = {
    where: RaceExtraVoteWhereUniqueInput
    create: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput>
  }

  export type RaceExtraVoteCreateManyUserInputEnvelope = {
    data: RaceExtraVoteCreateManyUserInput | RaceExtraVoteCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PasswordResetTokenCreateWithoutUserInput = {
    id?: string
    token: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
  }

  export type PasswordResetTokenUncheckedCreateWithoutUserInput = {
    id?: string
    token: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
  }

  export type PasswordResetTokenCreateOrConnectWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenCreateManyUserInputEnvelope = {
    data: PasswordResetTokenCreateManyUserInput | PasswordResetTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TeamUpsertWithoutUsersInput = {
    update: XOR<TeamUpdateWithoutUsersInput, TeamUncheckedUpdateWithoutUsersInput>
    create: XOR<TeamCreateWithoutUsersInput, TeamUncheckedCreateWithoutUsersInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutUsersInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutUsersInput, TeamUncheckedUpdateWithoutUsersInput>
  }

  export type TeamUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopUsers?: UserUpdateManyWithoutFastestPitstopTeamNestedInput
    drivers?: DriverUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopUsers?: UserUncheckedUpdateManyWithoutFastestPitstopTeamNestedInput
    drivers?: DriverUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type DriverUpsertWithoutFavoritedInput = {
    update: XOR<DriverUpdateWithoutFavoritedInput, DriverUncheckedUpdateWithoutFavoritedInput>
    create: XOR<DriverCreateWithoutFavoritedInput, DriverUncheckedCreateWithoutFavoritedInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutFavoritedInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutFavoritedInput, DriverUncheckedUpdateWithoutFavoritedInput>
  }

  export type DriverUpdateWithoutFavoritedInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    votes?: VoteUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutFavoritedInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUpsertWithoutFastestLapUsersInput = {
    update: XOR<DriverUpdateWithoutFastestLapUsersInput, DriverUncheckedUpdateWithoutFastestLapUsersInput>
    create: XOR<DriverCreateWithoutFastestLapUsersInput, DriverUncheckedCreateWithoutFastestLapUsersInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutFastestLapUsersInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutFastestLapUsersInput, DriverUncheckedUpdateWithoutFastestLapUsersInput>
  }

  export type DriverUpdateWithoutFastestLapUsersInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    votes?: VoteUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutFastestLapUsersInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type TeamUpsertWithoutFastestPitstopUsersInput = {
    update: XOR<TeamUpdateWithoutFastestPitstopUsersInput, TeamUncheckedUpdateWithoutFastestPitstopUsersInput>
    create: XOR<TeamCreateWithoutFastestPitstopUsersInput, TeamUncheckedCreateWithoutFastestPitstopUsersInput>
    where?: TeamWhereInput
  }

  export type TeamUpdateToOneWithWhereWithoutFastestPitstopUsersInput = {
    where?: TeamWhereInput
    data: XOR<TeamUpdateWithoutFastestPitstopUsersInput, TeamUncheckedUpdateWithoutFastestPitstopUsersInput>
  }

  export type TeamUpdateWithoutFastestPitstopUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUpdateManyWithoutTeamNestedInput
    drivers?: DriverUpdateManyWithoutTeamNestedInput
  }

  export type TeamUncheckedUpdateWithoutFastestPitstopUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    users?: UserUncheckedUpdateManyWithoutTeamNestedInput
    drivers?: DriverUncheckedUpdateManyWithoutTeamNestedInput
  }

  export type DriverUpsertWithoutMostDotdUsersInput = {
    update: XOR<DriverUpdateWithoutMostDotdUsersInput, DriverUncheckedUpdateWithoutMostDotdUsersInput>
    create: XOR<DriverCreateWithoutMostDotdUsersInput, DriverUncheckedCreateWithoutMostDotdUsersInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutMostDotdUsersInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutMostDotdUsersInput, DriverUncheckedUpdateWithoutMostDotdUsersInput>
  }

  export type DriverUpdateWithoutMostDotdUsersInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    votes?: VoteUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutMostDotdUsersInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
  }

  export type VoteUpsertWithWhereUniqueWithoutUserInput = {
    where: VoteWhereUniqueInput
    update: XOR<VoteUpdateWithoutUserInput, VoteUncheckedUpdateWithoutUserInput>
    create: XOR<VoteCreateWithoutUserInput, VoteUncheckedCreateWithoutUserInput>
  }

  export type VoteUpdateWithWhereUniqueWithoutUserInput = {
    where: VoteWhereUniqueInput
    data: XOR<VoteUpdateWithoutUserInput, VoteUncheckedUpdateWithoutUserInput>
  }

  export type VoteUpdateManyWithWhereWithoutUserInput = {
    where: VoteScalarWhereInput
    data: XOR<VoteUpdateManyMutationInput, VoteUncheckedUpdateManyWithoutUserInput>
  }

  export type SeasonVoteUpsertWithWhereUniqueWithoutUserInput = {
    where: SeasonVoteWhereUniqueInput
    update: XOR<SeasonVoteUpdateWithoutUserInput, SeasonVoteUncheckedUpdateWithoutUserInput>
    create: XOR<SeasonVoteCreateWithoutUserInput, SeasonVoteUncheckedCreateWithoutUserInput>
  }

  export type SeasonVoteUpdateWithWhereUniqueWithoutUserInput = {
    where: SeasonVoteWhereUniqueInput
    data: XOR<SeasonVoteUpdateWithoutUserInput, SeasonVoteUncheckedUpdateWithoutUserInput>
  }

  export type SeasonVoteUpdateManyWithWhereWithoutUserInput = {
    where: SeasonVoteScalarWhereInput
    data: XOR<SeasonVoteUpdateManyMutationInput, SeasonVoteUncheckedUpdateManyWithoutUserInput>
  }

  export type RaceScoreUpsertWithWhereUniqueWithoutUserInput = {
    where: RaceScoreWhereUniqueInput
    update: XOR<RaceScoreUpdateWithoutUserInput, RaceScoreUncheckedUpdateWithoutUserInput>
    create: XOR<RaceScoreCreateWithoutUserInput, RaceScoreUncheckedCreateWithoutUserInput>
  }

  export type RaceScoreUpdateWithWhereUniqueWithoutUserInput = {
    where: RaceScoreWhereUniqueInput
    data: XOR<RaceScoreUpdateWithoutUserInput, RaceScoreUncheckedUpdateWithoutUserInput>
  }

  export type RaceScoreUpdateManyWithWhereWithoutUserInput = {
    where: RaceScoreScalarWhereInput
    data: XOR<RaceScoreUpdateManyMutationInput, RaceScoreUncheckedUpdateManyWithoutUserInput>
  }

  export type RaceScoreScalarWhereInput = {
    AND?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
    OR?: RaceScoreScalarWhereInput[]
    NOT?: RaceScoreScalarWhereInput | RaceScoreScalarWhereInput[]
    id?: StringFilter<"RaceScore"> | string
    userId?: StringFilter<"RaceScore"> | string
    raceRound?: IntFilter<"RaceScore"> | number
    isSprint?: BoolFilter<"RaceScore"> | boolean
    totalPoints?: IntFilter<"RaceScore"> | number
    perfectPredictions?: IntFilter<"RaceScore"> | number
    details?: JsonNullableFilter<"RaceScore">
    createdAt?: DateTimeFilter<"RaceScore"> | Date | string
  }

  export type RaceExtraVoteUpsertWithWhereUniqueWithoutUserInput = {
    where: RaceExtraVoteWhereUniqueInput
    update: XOR<RaceExtraVoteUpdateWithoutUserInput, RaceExtraVoteUncheckedUpdateWithoutUserInput>
    create: XOR<RaceExtraVoteCreateWithoutUserInput, RaceExtraVoteUncheckedCreateWithoutUserInput>
  }

  export type RaceExtraVoteUpdateWithWhereUniqueWithoutUserInput = {
    where: RaceExtraVoteWhereUniqueInput
    data: XOR<RaceExtraVoteUpdateWithoutUserInput, RaceExtraVoteUncheckedUpdateWithoutUserInput>
  }

  export type RaceExtraVoteUpdateManyWithWhereWithoutUserInput = {
    where: RaceExtraVoteScalarWhereInput
    data: XOR<RaceExtraVoteUpdateManyMutationInput, RaceExtraVoteUncheckedUpdateManyWithoutUserInput>
  }

  export type RaceExtraVoteScalarWhereInput = {
    AND?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
    OR?: RaceExtraVoteScalarWhereInput[]
    NOT?: RaceExtraVoteScalarWhereInput | RaceExtraVoteScalarWhereInput[]
    id?: StringFilter<"RaceExtraVote"> | string
    userId?: StringFilter<"RaceExtraVote"> | string
    raceRound?: IntFilter<"RaceExtraVote"> | number
    dotdDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    dnfCount?: IntNullableFilter<"RaceExtraVote"> | number | null
    fastestLapDriverId?: StringNullableFilter<"RaceExtraVote"> | string | null
    startCollision?: BoolNullableFilter<"RaceExtraVote"> | boolean | null
    createdAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
    updatedAt?: DateTimeFilter<"RaceExtraVote"> | Date | string
  }

  export type PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    update: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    data: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateManyWithWhereWithoutUserInput = {
    where: PasswordResetTokenScalarWhereInput
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type PasswordResetTokenScalarWhereInput = {
    AND?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    OR?: PasswordResetTokenScalarWhereInput[]
    NOT?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    id?: StringFilter<"PasswordResetToken"> | string
    token?: StringFilter<"PasswordResetToken"> | string
    userId?: StringFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    used?: BoolFilter<"PasswordResetToken"> | boolean
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
  }

  export type UserCreateWithoutVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutVotesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutVotesInput, UserUncheckedCreateWithoutVotesInput>
  }

  export type DriverCreateWithoutVotesInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateWithoutVotesInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverCreateOrConnectWithoutVotesInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutVotesInput, DriverUncheckedCreateWithoutVotesInput>
  }

  export type UserUpsertWithoutVotesInput = {
    update: XOR<UserUpdateWithoutVotesInput, UserUncheckedUpdateWithoutVotesInput>
    create: XOR<UserCreateWithoutVotesInput, UserUncheckedCreateWithoutVotesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutVotesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutVotesInput, UserUncheckedUpdateWithoutVotesInput>
  }

  export type UserUpdateWithoutVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DriverUpsertWithoutVotesInput = {
    update: XOR<DriverUpdateWithoutVotesInput, DriverUncheckedUpdateWithoutVotesInput>
    create: XOR<DriverCreateWithoutVotesInput, DriverUncheckedCreateWithoutVotesInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutVotesInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutVotesInput, DriverUncheckedUpdateWithoutVotesInput>
  }

  export type DriverUpdateWithoutVotesInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutVotesInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type UserCreateWithoutSeasonVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSeasonVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSeasonVotesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSeasonVotesInput, UserUncheckedCreateWithoutSeasonVotesInput>
  }

  export type DriverCreateWithoutSeasonVotesInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
    team: TeamCreateNestedOneWithoutDriversInput
    votes?: VoteCreateNestedManyWithoutDriverInput
    favorited?: UserCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverUncheckedCreateWithoutSeasonVotesInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    teamId: string
    color?: string | null
    votes?: VoteUncheckedCreateNestedManyWithoutDriverInput
    favorited?: UserUncheckedCreateNestedManyWithoutFavoriteDriverInput
    fastestLapUsers?: UserUncheckedCreateNestedManyWithoutFastestLapDriverInput
    mostDotdUsers?: UserUncheckedCreateNestedManyWithoutMostDotdDriverInput
  }

  export type DriverCreateOrConnectWithoutSeasonVotesInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutSeasonVotesInput, DriverUncheckedCreateWithoutSeasonVotesInput>
  }

  export type UserUpsertWithoutSeasonVotesInput = {
    update: XOR<UserUpdateWithoutSeasonVotesInput, UserUncheckedUpdateWithoutSeasonVotesInput>
    create: XOR<UserCreateWithoutSeasonVotesInput, UserUncheckedCreateWithoutSeasonVotesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSeasonVotesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSeasonVotesInput, UserUncheckedUpdateWithoutSeasonVotesInput>
  }

  export type UserUpdateWithoutSeasonVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSeasonVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DriverUpsertWithoutSeasonVotesInput = {
    update: XOR<DriverUpdateWithoutSeasonVotesInput, DriverUncheckedUpdateWithoutSeasonVotesInput>
    create: XOR<DriverCreateWithoutSeasonVotesInput, DriverUncheckedCreateWithoutSeasonVotesInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutSeasonVotesInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutSeasonVotesInput, DriverUncheckedUpdateWithoutSeasonVotesInput>
  }

  export type DriverUpdateWithoutSeasonVotesInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    team?: TeamUpdateOneRequiredWithoutDriversNestedInput
    votes?: VoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutSeasonVotesInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    teamId?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type RaceScoreCreateWithoutRaceInput = {
    id?: string
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutRaceScoresInput
  }

  export type RaceScoreUncheckedCreateWithoutRaceInput = {
    id?: string
    userId: string
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceScoreCreateOrConnectWithoutRaceInput = {
    where: RaceScoreWhereUniqueInput
    create: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput>
  }

  export type RaceScoreCreateManyRaceInputEnvelope = {
    data: RaceScoreCreateManyRaceInput | RaceScoreCreateManyRaceInput[]
    skipDuplicates?: boolean
  }

  export type RaceExtraVoteCreateWithoutRaceInput = {
    id?: string
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutRaceExtraVotesInput
  }

  export type RaceExtraVoteUncheckedCreateWithoutRaceInput = {
    id?: string
    userId: string
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceExtraVoteCreateOrConnectWithoutRaceInput = {
    where: RaceExtraVoteWhereUniqueInput
    create: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput>
  }

  export type RaceExtraVoteCreateManyRaceInputEnvelope = {
    data: RaceExtraVoteCreateManyRaceInput | RaceExtraVoteCreateManyRaceInput[]
    skipDuplicates?: boolean
  }

  export type RaceScoreUpsertWithWhereUniqueWithoutRaceInput = {
    where: RaceScoreWhereUniqueInput
    update: XOR<RaceScoreUpdateWithoutRaceInput, RaceScoreUncheckedUpdateWithoutRaceInput>
    create: XOR<RaceScoreCreateWithoutRaceInput, RaceScoreUncheckedCreateWithoutRaceInput>
  }

  export type RaceScoreUpdateWithWhereUniqueWithoutRaceInput = {
    where: RaceScoreWhereUniqueInput
    data: XOR<RaceScoreUpdateWithoutRaceInput, RaceScoreUncheckedUpdateWithoutRaceInput>
  }

  export type RaceScoreUpdateManyWithWhereWithoutRaceInput = {
    where: RaceScoreScalarWhereInput
    data: XOR<RaceScoreUpdateManyMutationInput, RaceScoreUncheckedUpdateManyWithoutRaceInput>
  }

  export type RaceExtraVoteUpsertWithWhereUniqueWithoutRaceInput = {
    where: RaceExtraVoteWhereUniqueInput
    update: XOR<RaceExtraVoteUpdateWithoutRaceInput, RaceExtraVoteUncheckedUpdateWithoutRaceInput>
    create: XOR<RaceExtraVoteCreateWithoutRaceInput, RaceExtraVoteUncheckedCreateWithoutRaceInput>
  }

  export type RaceExtraVoteUpdateWithWhereUniqueWithoutRaceInput = {
    where: RaceExtraVoteWhereUniqueInput
    data: XOR<RaceExtraVoteUpdateWithoutRaceInput, RaceExtraVoteUncheckedUpdateWithoutRaceInput>
  }

  export type RaceExtraVoteUpdateManyWithWhereWithoutRaceInput = {
    where: RaceExtraVoteScalarWhereInput
    data: XOR<RaceExtraVoteUpdateManyMutationInput, RaceExtraVoteUncheckedUpdateManyWithoutRaceInput>
  }

  export type UserCreateWithoutRaceExtraVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRaceExtraVotesInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRaceExtraVotesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRaceExtraVotesInput, UserUncheckedCreateWithoutRaceExtraVotesInput>
  }

  export type RaceCreateWithoutExtraVotesInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    scores?: RaceScoreCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateWithoutExtraVotesInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    scores?: RaceScoreUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceCreateOrConnectWithoutExtraVotesInput = {
    where: RaceWhereUniqueInput
    create: XOR<RaceCreateWithoutExtraVotesInput, RaceUncheckedCreateWithoutExtraVotesInput>
  }

  export type UserUpsertWithoutRaceExtraVotesInput = {
    update: XOR<UserUpdateWithoutRaceExtraVotesInput, UserUncheckedUpdateWithoutRaceExtraVotesInput>
    create: XOR<UserCreateWithoutRaceExtraVotesInput, UserUncheckedCreateWithoutRaceExtraVotesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRaceExtraVotesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRaceExtraVotesInput, UserUncheckedUpdateWithoutRaceExtraVotesInput>
  }

  export type UserUpdateWithoutRaceExtraVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRaceExtraVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RaceUpsertWithoutExtraVotesInput = {
    update: XOR<RaceUpdateWithoutExtraVotesInput, RaceUncheckedUpdateWithoutExtraVotesInput>
    create: XOR<RaceCreateWithoutExtraVotesInput, RaceUncheckedCreateWithoutExtraVotesInput>
    where?: RaceWhereInput
  }

  export type RaceUpdateToOneWithWhereWithoutExtraVotesInput = {
    where?: RaceWhereInput
    data: XOR<RaceUpdateWithoutExtraVotesInput, RaceUncheckedUpdateWithoutExtraVotesInput>
  }

  export type RaceUpdateWithoutExtraVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    scores?: RaceScoreUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateWithoutExtraVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    scores?: RaceScoreUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type UserCreateWithoutRaceScoresInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRaceScoresInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRaceScoresInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRaceScoresInput, UserUncheckedCreateWithoutRaceScoresInput>
  }

  export type RaceCreateWithoutScoresInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    extraVotes?: RaceExtraVoteCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateWithoutScoresInput = {
    id?: string
    round: number
    name: string
    location: string
    date: Date | string
    circuitId?: string | null
    url?: string | null
    country?: string | null
    trackImage?: string | null
    isTesting?: boolean
    completed?: boolean
    canceled?: boolean
    results?: RaceCreateresultsInput | string[]
    hasSprint?: boolean
    sprintDate?: Date | string | null
    sprintCompleted?: boolean
    sprintResults?: RaceCreatesprintResultsInput | string[]
    actualDotd?: string | null
    actualDnfCount?: number | null
    actualFastestLap?: string | null
    actualStartCollision?: boolean | null
    extraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceCreateOrConnectWithoutScoresInput = {
    where: RaceWhereUniqueInput
    create: XOR<RaceCreateWithoutScoresInput, RaceUncheckedCreateWithoutScoresInput>
  }

  export type UserUpsertWithoutRaceScoresInput = {
    update: XOR<UserUpdateWithoutRaceScoresInput, UserUncheckedUpdateWithoutRaceScoresInput>
    create: XOR<UserCreateWithoutRaceScoresInput, UserUncheckedCreateWithoutRaceScoresInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRaceScoresInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRaceScoresInput, UserUncheckedUpdateWithoutRaceScoresInput>
  }

  export type UserUpdateWithoutRaceScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRaceScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RaceUpsertWithoutScoresInput = {
    update: XOR<RaceUpdateWithoutScoresInput, RaceUncheckedUpdateWithoutScoresInput>
    create: XOR<RaceCreateWithoutScoresInput, RaceUncheckedCreateWithoutScoresInput>
    where?: RaceWhereInput
  }

  export type RaceUpdateToOneWithWhereWithoutScoresInput = {
    where?: RaceWhereInput
    data: XOR<RaceUpdateWithoutScoresInput, RaceUncheckedUpdateWithoutScoresInput>
  }

  export type RaceUpdateWithoutScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    extraVotes?: RaceExtraVoteUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateWithoutScoresInput = {
    id?: StringFieldUpdateOperationsInput | string
    round?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: NullableStringFieldUpdateOperationsInput | string | null
    url?: NullableStringFieldUpdateOperationsInput | string | null
    country?: NullableStringFieldUpdateOperationsInput | string | null
    trackImage?: NullableStringFieldUpdateOperationsInput | string | null
    isTesting?: BoolFieldUpdateOperationsInput | boolean
    completed?: BoolFieldUpdateOperationsInput | boolean
    canceled?: BoolFieldUpdateOperationsInput | boolean
    results?: RaceUpdateresultsInput | string[]
    hasSprint?: BoolFieldUpdateOperationsInput | boolean
    sprintDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sprintCompleted?: BoolFieldUpdateOperationsInput | boolean
    sprintResults?: RaceUpdatesprintResultsInput | string[]
    actualDotd?: NullableStringFieldUpdateOperationsInput | string | null
    actualDnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    actualFastestLap?: NullableStringFieldUpdateOperationsInput | string | null
    actualStartCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    extraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type UserCreateWithoutPasswordResetTokensInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    team?: TeamCreateNestedOneWithoutUsersInput
    favoriteDriver?: DriverCreateNestedOneWithoutFavoritedInput
    fastestLapDriver?: DriverCreateNestedOneWithoutFastestLapUsersInput
    fastestPitstopTeam?: TeamCreateNestedOneWithoutFastestPitstopUsersInput
    mostDotdDriver?: DriverCreateNestedOneWithoutMostDotdUsersInput
    votes?: VoteCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPasswordResetTokensInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    votes?: VoteUncheckedCreateNestedManyWithoutUserInput
    seasonVotes?: SeasonVoteUncheckedCreateNestedManyWithoutUserInput
    raceScores?: RaceScoreUncheckedCreateNestedManyWithoutUserInput
    raceExtraVotes?: RaceExtraVoteUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPasswordResetTokensInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPasswordResetTokensInput, UserUncheckedCreateWithoutPasswordResetTokensInput>
  }

  export type UserUpsertWithoutPasswordResetTokensInput = {
    update: XOR<UserUpdateWithoutPasswordResetTokensInput, UserUncheckedUpdateWithoutPasswordResetTokensInput>
    create: XOR<UserCreateWithoutPasswordResetTokensInput, UserUncheckedCreateWithoutPasswordResetTokensInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPasswordResetTokensInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPasswordResetTokensInput, UserUncheckedUpdateWithoutPasswordResetTokensInput>
  }

  export type UserUpdateWithoutPasswordResetTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPasswordResetTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyFastestPitstopTeamInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DriverCreateManyTeamInput = {
    slug: string
    name: string
    number: number
    country?: string | null
    active?: boolean
    activeSeason?: boolean
    color?: string | null
  }

  export type UserUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutFastestPitstopTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFastestPitstopTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutFastestPitstopTeamInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DriverUpdateWithoutTeamInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutDriverNestedInput
    favorited?: UserUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutTeamInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
    votes?: VoteUncheckedUpdateManyWithoutDriverNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutDriverNestedInput
    favorited?: UserUncheckedUpdateManyWithoutFavoriteDriverNestedInput
    fastestLapUsers?: UserUncheckedUpdateManyWithoutFastestLapDriverNestedInput
    mostDotdUsers?: UserUncheckedUpdateManyWithoutMostDotdDriverNestedInput
  }

  export type DriverUncheckedUpdateManyWithoutTeamInput = {
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    country?: NullableStringFieldUpdateOperationsInput | string | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activeSeason?: BoolFieldUpdateOperationsInput | boolean
    color?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoteCreateManyDriverInput = {
    id?: string
    userId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type SeasonVoteCreateManyDriverInput = {
    id?: string
    userId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyFavoriteDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyFastestLapDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDotdDriverId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyMostDotdDriverInput = {
    id?: string
    username: string
    password: string
    name?: string | null
    isAdmin?: boolean
    teamId?: string | null
    favoriteDriverId?: string | null
    fastestLapDriverId?: string | null
    fastestPitstopTeamId?: string | null
    mostDnfRange?: string | null
    firstRaceCollision?: boolean | null
    firstRaceRain?: boolean | null
    unlockedSeason?: boolean
    avatar?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VoteUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVotesNestedInput
  }

  export type VoteUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSeasonVotesNestedInput
  }

  export type SeasonVoteUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutFavoriteDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFavoriteDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutFavoriteDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutFastestLapDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    mostDotdDriver?: DriverUpdateOneWithoutMostDotdUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutFastestLapDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutFastestLapDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutMostDotdDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    team?: TeamUpdateOneWithoutUsersNestedInput
    favoriteDriver?: DriverUpdateOneWithoutFavoritedNestedInput
    fastestLapDriver?: DriverUpdateOneWithoutFastestLapUsersNestedInput
    fastestPitstopTeam?: TeamUpdateOneWithoutFastestPitstopUsersNestedInput
    votes?: VoteUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutMostDotdDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votes?: VoteUncheckedUpdateManyWithoutUserNestedInput
    seasonVotes?: SeasonVoteUncheckedUpdateManyWithoutUserNestedInput
    raceScores?: RaceScoreUncheckedUpdateManyWithoutUserNestedInput
    raceExtraVotes?: RaceExtraVoteUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutMostDotdDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    teamId?: NullableStringFieldUpdateOperationsInput | string | null
    favoriteDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    fastestPitstopTeamId?: NullableStringFieldUpdateOperationsInput | string | null
    mostDnfRange?: NullableStringFieldUpdateOperationsInput | string | null
    firstRaceCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    firstRaceRain?: NullableBoolFieldUpdateOperationsInput | boolean | null
    unlockedSeason?: BoolFieldUpdateOperationsInput | boolean
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteCreateManyUserInput = {
    id?: string
    driverId: string
    raceRound: string
    createdAt?: Date | string
  }

  export type SeasonVoteCreateManyUserInput = {
    id?: string
    driverId: string
    position: number
    season?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceScoreCreateManyUserInput = {
    id?: string
    raceRound: number
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceExtraVoteCreateManyUserInput = {
    id?: string
    raceRound: number
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PasswordResetTokenCreateManyUserInput = {
    id?: string
    token: string
    expiresAt: Date | string
    used?: boolean
    createdAt?: Date | string
  }

  export type VoteUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: DriverUpdateOneRequiredWithoutVotesNestedInput
  }

  export type VoteUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    raceRound?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    driver?: DriverUpdateOneRequiredWithoutSeasonVotesNestedInput
  }

  export type SeasonVoteUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SeasonVoteUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    position?: IntFieldUpdateOperationsInput | number
    season?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    race?: RaceUpdateOneRequiredWithoutScoresNestedInput
  }

  export type RaceScoreUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    race?: RaceUpdateOneRequiredWithoutExtraVotesNestedInput
  }

  export type RaceExtraVoteUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceRound?: IntFieldUpdateOperationsInput | number
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    used?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreCreateManyRaceInput = {
    id?: string
    userId: string
    isSprint?: boolean
    totalPoints?: number
    perfectPredictions?: number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RaceExtraVoteCreateManyRaceInput = {
    id?: string
    userId: string
    dotdDriverId?: string | null
    dnfCount?: number | null
    fastestLapDriverId?: string | null
    startCollision?: boolean | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RaceScoreUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRaceScoresNestedInput
  }

  export type RaceScoreUncheckedUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceScoreUncheckedUpdateManyWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    isSprint?: BoolFieldUpdateOperationsInput | boolean
    totalPoints?: IntFieldUpdateOperationsInput | number
    perfectPredictions?: IntFieldUpdateOperationsInput | number
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutRaceExtraVotesNestedInput
  }

  export type RaceExtraVoteUncheckedUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceExtraVoteUncheckedUpdateManyWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    dotdDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    dnfCount?: NullableIntFieldUpdateOperationsInput | number | null
    fastestLapDriverId?: NullableStringFieldUpdateOperationsInput | string | null
    startCollision?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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