var e={cohesion:`namespace DeveloperUniverse.Samples.Cohesion.Before
{
    public record Loan(string Reader, DateOnly Due)
    {
        public decimal Fine(DateOnly returned) =>
            Math.Max(0, returned.DayNumber - Due.DayNumber) * 0.5m;

        public string Reminder() =>
            $"{Reader}, the book is due on {Due:yyyy-MM-dd}.";

        public string LineOfFile() =>
            $"{Reader};{Due:yyyy-MM-dd}";
    }
}

namespace DeveloperUniverse.Samples.Cohesion.After
{
    public record Loan(string Reader, DateOnly Due)
    {
        public decimal Fine(DateOnly returned) =>
            Math.Max(0, returned.DayNumber - Due.DayNumber) * 0.5m;
    }

    public class ReminderText
    {
        public string For(Loan loan) =>
            $"{loan.Reader}, the book is due on {loan.Due:yyyy-MM-dd}.";
    }

    public class LoanFile
    {
        public string LineOf(Loan loan) =>
            $"{loan.Reader};{loan.Due:yyyy-MM-dd}";
    }
}
`,dependencies:`namespace DeveloperUniverse.Samples.Dependencies.Before
{
    public class Greenhouse
    {
        public bool MustOpenWindow() =>
            new SensorOnTheRoof().Degrees() > 28;
    }

    public class SensorOnTheRoof
    {
        public int Degrees() =>
            int.Parse(File.ReadAllText("roof-sensor.txt"));
    }
}

namespace DeveloperUniverse.Samples.Dependencies.After
{
    public interface IThermometer
    {
        int Degrees();
    }

    public class Greenhouse(IThermometer thermometer)
    {
        public bool MustOpenWindow() =>
            thermometer.Degrees() > 28;
    }

    public class SensorOnTheRoof : IThermometer
    {
        public int Degrees() =>
            int.Parse(File.ReadAllText("roof-sensor.txt"));
    }

    public class HotDay : IThermometer
    {
        public int Degrees() => 35;
    }
}
`,patterns:`namespace DeveloperUniverse.Samples.Patterns.Before
{
    public interface IWelcome
    {
        string TextFor(string guest);
    }

    public class PlainWelcome : IWelcome
    {
        public string TextFor(string guest) => $"Welcome, {guest}.";
    }

    public class WelcomeFactory
    {
        public IWelcome Create() => new PlainWelcome();
    }

    public class Reception
    {
        public string Greet(string guest) =>
            new WelcomeFactory().Create().TextFor(guest);
    }
}

namespace DeveloperUniverse.Samples.Patterns.After
{
    public class Reception
    {
        public string Greet(string guest) => $"Welcome, {guest}.";
    }
}
`,refactoring:`namespace DeveloperUniverse.Samples.Refactoring.Before
{
    public class Parking
    {
        public decimal Fee(int hours, bool isResident, bool isSunday)
        {
            decimal fee;
            if (isSunday)
            {
                fee = 0m;
            }
            else
            {
                if (isResident)
                {
                    fee = hours * 2m * 0.5m;
                }
                else
                {
                    fee = hours * 2m;
                }
            }
            return fee;
        }
    }
}

namespace DeveloperUniverse.Samples.Refactoring.After
{
    public class Parking
    {
        private const decimal FullPrice = 2m;
        private const decimal ResidentPrice = 1m;

        public decimal Fee(int hours, bool isResident, bool isSunday)
        {
            if (isSunday) return 0m;
            return hours * (isResident ? ResidentPrice : FullPrice);
        }
    }
}
`,testLevels:`namespace DeveloperUniverse.Samples.TestLevels.Before
{
    public class CinemaTests
    {
        public bool ChildrenPayHalf()
        {
            var screen = new CinemaScreen();
            screen.ChooseFilm("The Lighthouse Keeper");
            screen.ChooseSeat(12);
            screen.TypeAge(8);
            return screen.Total() == "10.00";
        }
    }

    public class CinemaScreen
    {
        private string film = "";
        private int seat;
        private int age;

        public void ChooseFilm(string name) => film = name;

        public void ChooseSeat(int number) => seat = number;

        public void TypeAge(int years) => age = years;

        public string Total()
        {
            if (film == "" || seat == 0) return "";
            return age < 12 ? "10.00" : "20.00";
        }
    }
}

namespace DeveloperUniverse.Samples.TestLevels.After
{
    public class TicketTests
    {
        public bool ChildrenPayHalf() => new Ticket(20m).PriceAt(11) == 10m;

        public bool SomeoneOf12PaysAll() => new Ticket(20m).PriceAt(12) == 20m;
    }

    public class CinemaTests
    {
        public bool TheScreenShowsThePrice()
        {
            var screen = new CinemaScreen();
            screen.ChooseFilm("The Lighthouse Keeper");
            screen.ChooseSeat(12);
            screen.TypeAge(8);
            return screen.Total() == "10.00";
        }
    }

    public class Ticket(decimal fullPrice)
    {
        public decimal PriceAt(int age) =>
            age < 12 ? fullPrice / 2 : fullPrice;
    }

    public class CinemaScreen
    {
        private string film = "";
        private int seat;
        private int age;

        public void ChooseFilm(string name) => film = name;

        public void ChooseSeat(int number) => seat = number;

        public void TypeAge(int years) => age = years;

        public string Total()
        {
            if (film == "" || seat == 0) return "";
            return FormattableString.Invariant($"{new Ticket(20m).PriceAt(age):0.00}");
        }
    }
}
`,testFirst:`namespace DeveloperUniverse.Samples.TestFirst.Before
{
    public class WaterSlide
    {
        public bool Allows(int centimetres) => centimetres > 140;
    }

    public class WaterSlideTests
    {
        public bool TallPeopleMayEnter() =>
            new WaterSlide().Allows(180);
    }
}

namespace DeveloperUniverse.Samples.TestFirst.After
{
    public class WaterSlide
    {
        public bool Allows(int centimetres) => centimetres >= 140;
    }

    public class WaterSlideTests
    {
        public bool SomeoneOf140MayEnter() =>
            new WaterSlide().Allows(140);

        public bool SomeoneOf139MayNotEnter() =>
            !new WaterSlide().Allows(139);
    }
}
`,api:`namespace DeveloperUniverse.Samples.Api.Before
{
    public record BicycleRow(
        int Id,
        string Model,
        decimal PricePerDay,
        decimal PurchasePrice,
        string LockNumber);

    public class RentalApi(BicycleRow row)
    {
        public BicycleRow Get() => row;
    }
}

namespace DeveloperUniverse.Samples.Api.After
{
    public record BicycleRow(
        int Id,
        string Model,
        decimal PricePerDay,
        decimal PurchasePrice,
        string LockNumber);

    public record BicycleAnswer(
        int Id,
        string Model,
        decimal PricePerDay);

    public class RentalApi(BicycleRow row)
    {
        public BicycleAnswer Get() =>
            new(row.Id, row.Model, row.PricePerDay);
    }
}
`,expandContract:`namespace DeveloperUniverse.Samples.ExpandContract.Before
{
    public class Oven
    {
        public double Celsius { get; private set; }

        public void SetTemperature(double fahrenheit) =>
            Celsius = (fahrenheit - 32) * 5 / 9;
    }
}

namespace DeveloperUniverse.Samples.ExpandContract.After
{
    public class Oven
    {
        public double Celsius { get; private set; }

        public void HeatTo(double celsius) =>
            Celsius = celsius;

        [Obsolete("Use HeatTo, in degrees Celsius.")]
        public void SetTemperature(double fahrenheit) =>
            HeatTo((fahrenheit - 32) * 5 / 9);
    }
}
`,smallChanges:`namespace DeveloperUniverse.Samples.SmallChanges.Before
{
    public class ClubFee(decimal monthly)
    {
        public string BillFor(int month) =>
            $"Month {month}: \${monthly}";
    }
}

namespace DeveloperUniverse.Samples.SmallChanges.After
{
    public class ClubFee(decimal monthly, bool hasSeasons)
    {
        public string BillFor(int month) =>
            $"Month {month}: \${PriceIn(month)}";

        private decimal PriceIn(int month) =>
            hasSeasons ? monthly * ShareOf(month) : monthly;

        private static decimal ShareOf(int month) =>
            month >= 6 && month <= 8 ? 1.2m : 0.9m;
    }
}
`,release:`namespace DeveloperUniverse.Samples.Release.Before
{
    public class RadioApp(int percent)
    {
        public string PlayerFor(int listener) =>
            Random.Shared.Next(100) < percent
                ? $"new player for {listener}"
                : $"old player for {listener}";
    }
}

namespace DeveloperUniverse.Samples.Release.After
{
    public class RadioApp(int percent)
    {
        public string PlayerFor(int listener) =>
            listener % 100 < percent
                ? $"new player for {listener}"
                : $"old player for {listener}";
    }
}
`,observability:`namespace DeveloperUniverse.Samples.Observability.Before
{
    public class BusDoor(Action<string> write)
    {
        public void Close(bool isBlocked)
        {
            if (isBlocked) write("Something went wrong");
        }
    }
}

namespace DeveloperUniverse.Samples.Observability.After
{
    public record DoorFailure(
        string Bus,
        string Line,
        string Version,
        string Reason);

    public class BusDoor(
        string bus,
        string line,
        string version,
        Action<DoorFailure> write)
    {
        public void Close(bool isBlocked)
        {
            if (isBlocked) write(new(bus, line, version, "Blocked"));
        }
    }
}
`,secureCode:`namespace DeveloperUniverse.Samples.SecureCode.Before
{
    public class Newsletters(string folder)
    {
        public string Read(string fileName) =>
            File.ReadAllText(Path.Combine(folder, fileName));
    }
}

namespace DeveloperUniverse.Samples.SecureCode.After
{
    public class Newsletters(IReadOnlyDictionary<int, string> files)
    {
        public string? Read(int number) =>
            files.TryGetValue(number, out var path)
                ? File.ReadAllText(path)
                : null;
    }
}
`};export{e as t};