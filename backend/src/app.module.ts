import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ChatModule } from './chat/chat.module';
import { LikesModule } from './modules/likes/likes.module';
import { PostsModule } from './modules/posts/posts.module';
import { MessagesModule } from './modules/messages/messages.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    ChatModule,
    LikesModule,
    PostsModule,
    MessagesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
