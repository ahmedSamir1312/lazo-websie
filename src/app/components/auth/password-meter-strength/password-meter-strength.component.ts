import { Component,  EventEmitter, OnInit, Output, } from '@angular/core';

@Component({
  selector: 'app-password-meter-strength',
  standalone: true,
  imports: [],
  templateUrl: './password-meter-strength.component.html',
  styleUrl: './password-meter-strength.component.scss'
})

export class PasswordMeterStrengthComponent implements OnInit {
    bar0!: string;
    bar1!: string;
    bar2!: string;
    bar3!: string;
    password !:string;
    private colors = ['darkred', 'orangered', 'orange', 'yellowgreen'];
    public message : string = 'poor'
    messageColor!: string;
    @Output() passwordStrength = new EventEmitter<boolean>();

    ngOnInit(): void {
    }
    
    checkStrength(password: string) {
        let force = 0;
        const regex = /[$-/:-?{-~!"^_@`\[\]]/g;
        const lowerLetters = /[a-z]+/.test(password);  
        const upperLetters = /[A-Z]+/.test(password);  
        const numbers = /[0-9]+/.test(password);   
        const symbols = regex.test(password);   
    
        // 3: عدد الأنماط المتوفقة
        const flags = [lowerLetters, upperLetters, numbers, symbols];
    
        let passedMatches = 0;
        for (const flag of flags) {
            passedMatches += flag === true ? 1 : 0;
        }
    
        // 4: حساب القوة بناءً على الأنماط المتوفقة
        force += passedMatches * 10;  // كل نمط يعطي 10 نقاط
    
        // 5: ضبط القوة بناءً على عدد الأنماط المتوفقة
        force = passedMatches === 1 ? Math.min(force, 10) : force;
        force = passedMatches === 2 ? Math.min(force, 20) : force;
        force = passedMatches === 3 ? Math.min(force, 30) : force;
        force = passedMatches === 4 ? Math.min(force, 40) : force;
    
        // 6: إرجاع النتيجة
        return force;
    }
    
    passStrength( pass:string ) {
        this.password=pass;
        this.setBarColors(4, '#DDD');

        if (this.password) {
            const pwdStrength = this.checkStrength(this.password);
            pwdStrength === 40 ? this.passwordStrength.emit(true) : this.passwordStrength.emit(false);

            const color = this.getColor(pwdStrength);
            this.setBarColors(color.index, color.color);

            switch (pwdStrength) {
                case 10:
                this.message = 'Poor';
                break;
                case 20:
                this.message = 'Not Good';
                break;
                case 30:
                this.message = 'Average';
                break;
                case 40:
                this.message = 'Good';
                break;
            }
        } 
        else {
           this.message = '';
        }
    }

    getPassword(event:any) {
        this.password=event.target.value
        this.passStrength(this.password)
    }

    getColor(strength: number) {
        let index = 0;

        if (strength === 10) {
            index = 0;
        } 
        else if (strength === 20) {
            index = 1;
        } 
        else if (strength === 30) {
            index = 2;
        } 
        else if (strength === 40) {
            index = 3;
        } 
        else {
            index = 4;
        }

        this.messageColor = this.colors[index];

        return {
            index: index + 1,
            color: this.colors[index],
        };
    }

    setBarColors(count: number, color: string) {
        for (let n = 0; n < count; n++) {
        (this as any)['bar' + n] = color;
        }
    }
}
