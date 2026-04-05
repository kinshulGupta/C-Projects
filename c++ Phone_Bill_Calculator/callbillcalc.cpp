#include <iostream>
#include <fstream>
#include <string>

using namespace std;

class PhoneBillCalculator
{
private:
    double callRatePerMinuteSTD;
    double callRatePerMinuteISD;
    double callRatePerCall;
    double monthlyCharge;
    string customerName;
    string phoneNumber;
    string email;

public:
    PhoneBillCalculator(double ratePerMinuteSTD, double ratePerMinuteISD, double ratePerCall, double monthlyFee, const string &name, const string &phone, const string &mail)
    {
        callRatePerMinuteSTD = ratePerMinuteSTD;
        callRatePerMinuteISD = ratePerMinuteISD;
        callRatePerCall = ratePerCall;
        monthlyCharge = monthlyFee;
        customerName = name;
        phoneNumber = phone;
        email = mail;
    }

    void calculateBillBasedOnCalls(int numberOfCalls)
    {
        double totalBill = monthlyCharge;
        double callsCost = numberOfCalls * callRatePerCall;

        displayAndWriteBillDetails("Type: Number of Calls", numberOfCalls, totalBill + callsCost);
    }

    void calculateBillBasedOnDurationSTD(int callDuration)
    {
        double callCost = callDuration * callRatePerMinuteSTD;

        displayAndWriteBillDetails("Type: Duration of a Single Call STD", callDuration, monthlyCharge + callCost);
    }

    void calculateBillBasedOnDurationISD(int callDuration)
    {
        double callCost = callDuration * callRatePerMinuteISD;

        displayAndWriteBillDetails("Type: Duration of a Single Call ISD", callDuration, monthlyCharge + callCost);
    }

    void setCustomerDetails(const string &name, const string &phone, const string &mail)
    {
        customerName = name;
        phoneNumber = phone;
        email = mail;
    }

    string getCustomerName() const
    {
        return customerName;
    }

private:
    void displayAndWriteBillDetails(const string &type, int value, double totalCost)
    {
        cout << "\nBilling Summary\n\n";
        cout << "Customer Name: " << customerName << endl;
        cout << "Customer Phone Number: " << phoneNumber << endl;
        cout << "Customer Email: " << email << endl;
        cout << "Monthly Charge: Rs." << monthlyCharge << endl;
        cout << "Total Bill based on " << type << ": Rs." << totalCost << endl;

        ofstream outFile("billing_data.txt", ios::app);
        if (outFile.is_open())
        {
            outFile << "Customer Name: " << customerName << endl;
            outFile << "Customer Phone Number: " << phoneNumber << endl;
            outFile << "Customer Email: " << email << endl;
            outFile << type << endl;
            outFile << "Value: " << value << endl;
            outFile << "Total Bill: Rs." << totalCost << endl;
            outFile << "--------------------------\n";
            outFile.close();
        }
        else
        {
            cout << "Unable to open file!" << endl;
        }
    }
};

// Function to display file content
void displayBillingDataFile()
{
    ifstream inFile("billing_data.txt");

    if (inFile.is_open())
    {
        cout << "\nContents of Billing Data File:\n\n";
        string line;
        while (getline(inFile, line))
        {
            cout << line << endl;
        }
        inFile.close();
    }
    else
    {
        cout << "Unable to open file or no data available!" << endl;
    }
}

int main()
{
    const double ratePerMinuteSTD = 0.30;
    const double ratePerMinuteISD = 2.30;
    const double ratePerCall = 5.00;
    const double monthlyFee = 250.00;

    PhoneBillCalculator billCalculator(ratePerMinuteSTD, ratePerMinuteISD, ratePerCall, monthlyFee, "", "", "");

    cout << "Student Name: Kinshul Gupta\n";
    cout << "Course: B.C.A.\n";
    cout << "Project: 2nd Year Project\n\n";

    int choice;

    do
    {
        cout << "\nPhone Bill Calculator\n\n";
        cout << "1. Enter/Change Customer Details\n";
        cout << "2. Calculate bill based on number of calls\n";
        cout << "3. Calculate bill based on duration of a single call (STD)\n";
        cout << "4. Calculate bill based on duration of a single call (ISD)\n";
        cout << "5. Display Billing Data File\n";
        cout << "6. Exit\n";
        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice)
        {
        case 1:
        {
            string newName, newPhone, newEmail;

            cin.ignore(); // FIXED input issue

            cout << "Enter Customer Name: ";
            getline(cin, newName);

            cout << "Enter Phone Number: ";
            getline(cin, newPhone);

            cout << "Enter Email: ";
            getline(cin, newEmail);

            billCalculator.setCustomerDetails(newName, newPhone, newEmail);
            break;
        }
        case 2:
        {
            if (billCalculator.getCustomerName().empty())
            {
                cout << "Please enter customer details first (Option 1).\n";
            }
            else
            {
                int numberOfCalls;
                cout << "Enter number of calls: ";
                cin >> numberOfCalls;
                billCalculator.calculateBillBasedOnCalls(numberOfCalls);
            }
            break;
        }
        case 3:
        {
            if (billCalculator.getCustomerName().empty())
            {
                cout << "Please enter customer details first (Option 1).\n";
            }
            else
            {
                int callDuration;
                cout << "Enter STD call duration (minutes): ";
                cin >> callDuration;
                billCalculator.calculateBillBasedOnDurationSTD(callDuration);
            }
            break;
        }
        case 4:
        {
            if (billCalculator.getCustomerName().empty())
            {
                cout << "Please enter customer details first (Option 1).\n";
            }
            else
            {
                int callDuration;
                cout << "Enter ISD call duration (minutes): ";
                cin >> callDuration;
                billCalculator.calculateBillBasedOnDurationISD(callDuration);
            }
            break;
        }
        case 5:
            displayBillingDataFile();
            break;

        case 6:
            cout << "Exiting program...\n";
            break;

        default:
            cout << "Invalid choice!\n";
        }

    } while (choice != 6);

    return 0;
}
