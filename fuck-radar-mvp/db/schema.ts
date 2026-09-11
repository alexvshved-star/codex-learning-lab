import { sqliteTable, text, integer, primaryKey, index, uniqueIndex } from 'drizzle-orm/sqlite-core';
export const profiles=sqliteTable('profiles',{
 id:text('id').primaryKey(),userId:text('user_id').notNull().unique(),name:text('name').notNull(),bio:text('bio').notNull().default(''),intent:text('intent').notNull().default('casual'),createdAt:integer('created_at').notNull(),adultConfirmedAt:integer('adult_confirmed_at').notNull()
});
export const likes=sqliteTable('likes',{sender:text('sender').notNull().references(()=>profiles.id),recipient:text('recipient').notNull(),createdAt:integer('created_at').notNull()},t=>[primaryKey({columns:[t.sender,t.recipient]})]);
export const blocks=sqliteTable('blocks',{sender:text('sender').notNull().references(()=>profiles.id),recipient:text('recipient').notNull(),createdAt:integer('created_at').notNull()},t=>[primaryKey({columns:[t.sender,t.recipient]})]);
export const messages=sqliteTable('messages',{id:integer('id').primaryKey({autoIncrement:true}),sender:text('sender').notNull().references(()=>profiles.id),recipient:text('recipient').notNull().references(()=>profiles.id),body:text('body').notNull(),clientId:text('client_id').notNull(),createdAt:integer('created_at').notNull()},t=>[uniqueIndex('messages_sender_client').on(t.sender,t.clientId),index('messages_pair_id').on(t.sender,t.recipient,t.id)]);
