import { ConflictException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import mongoose from "mongoose";
import { UserSchema } from "../users/schema/user.schema";
import { RegisterDto } from "./dto/register.dto";
import * as bcrypt from 'bcrypt';
import { LoginDto } from "./dto/login.dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";


@Injectable()
export class AuthService {
    private userModel : mongoose.Model<any>;

    constructor(
        @Inject('DATABASE_CONNECTION')
        private readonly connection: typeof mongoose,
        private readonly jwtService: JwtService
    ) {
        this.userModel = this.connection.model('User', UserSchema)
    }
    // register

    async register(dto: RegisterDto){
        const existing = await this.userModel.findOne({email: dto.email});
        if(existing) throw new ConflictException('Email already in use');
        const hashed = await bcrypt.hash(dto.password, 10);
        const user = await this.userModel.create({
            ...dto,
            password: hashed,
        });

        const payload = {sub: user._id, email: user.email};
        return {
            user: this.sanitize(user),
            accessToken: this.jwtService.sign(payload),
            refreshToken: this.jwtService.sign(payload, {expiresIn: '7d'}),
        };
    }

    //login

    async login(dto: LoginDto) {
        const user = await this.userModel.findOne({ email: dto.email});
        if(!user) throw new UnauthorizedException('Invalid credentials');

        const match = await bcrypt.compare(dto.password, user.password);
        if(!match) throw new UnauthorizedException('Invalid credentials');

        const payload = { sub: user._id, email: user.email};
        return {
            user: this.sanitize(user),
            accessToken: this.jwtService.sign(payload),
            refreshToken: this.jwtService.sign(payload, { expiresIn: '7d'}), 
        };
    }

    // profile
    async getProfile(userId: string){
        const user = await this.userModel.findById(userId).select('-password');
        return { user };
    }

    async updateProfile(userId: string, dto: UpdateProfileDto) {
        const user = await this.userModel.findByIdAndUpdate(userId,dto, { new : true}).select('-password');
        return { user};
    }

    // sanitize user object

    private sanitize(user: any) {
        const obj = user.toObject();
        delete obj.password;
        return obj;
    }
}