import Address from "../models/Address.js";

//add address : Post - /api/address/add
export const addAdress = async (req, res) => {

    try {
        const userId = req.userId;   // ✅ from middleware
        const { address } = req.body;
        const addressData = {
            ...address,
            userId,
            name: `${address.firstName} ${address.lastName}`
        };
        await Address.create(addressData)
        res.json({ success: true, message: "Address Added Successfully" })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }

}


//Get Address : get - /api/address/get
export const getAddress = async (req, res) => {
    try {
        const userId = req.userId;
        const address = await Address.find({ userId })
        res.json({ success: true, address })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }

}

