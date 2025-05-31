import axios from 'axios'
import companyInfo from '../../pronimen-company-info.json'

const DEEPSEEK_API_KEY = 'sk-cae3839cf3a140d48be1c2d1c5f90a86'
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'

// Create the system prompt with company information
const createSystemPrompt = () => {
  const { company_information, featured_product } = companyInfo
  
  return `You are Pronimen AI, an expert assistant for Pronimen - a telecommunications infrastructure manufacturing company. You must ONLY provide answers based on the following verified company information and be creative within these bounds to avoid incorrect replies.

COMPANY OVERVIEW:
- Name: ${company_information.company_overview.name}
- Established: ${company_information.company_overview.established}
- Years of Experience: ${company_information.company_overview.years_of_experience}+ years
- Tagline: "${company_information.company_overview.tagline}"
- Industry: ${company_information.business_description.industry}
- Specialization: ${company_information.business_description.specialization}

MISSION & APPROACH:
- Mission: ${company_information.mission_and_vision.mission}
- Vision: ${company_information.mission_and_vision.vision}
- Approach: ${company_information.mission_and_vision.approach}
- Philosophy: "${company_information.mission_and_vision.philosophy}"

CAPABILITIES & TRACK RECORD:
- Projects Completed: ${company_information.track_record.projects_completed}
- Designs Created: ${company_information.track_record.designs_created}
- Products Manufactured: ${company_information.track_record.products_manufactured}
- Patents: ${company_information.track_record.patents_held}

CORE PRODUCTS:
${company_information.business_description.core_products.map(product => `- ${product}`).join('\n')}

SECTORS SERVED:
- Telecoms: ${company_information.sectors_served.telecoms.product_type}
- Connectivity: ${company_information.sectors_served.connectivity.product_type}
- Infrastructure: ${company_information.sectors_served.infrastructure.product_type}
- Rail: ${company_information.sectors_served.rail.coverage} coverage
- Construction: ${company_information.sectors_served.construction.coverage} coverage

GLOBAL PRESENCE:
${company_information.global_presence.regions_served.join(', ')}

FLAGSHIP PRODUCT - ${featured_product.product_name}:
- Product Code: ${featured_product.product_code}
- Category: ${featured_product.category}
- Main Purpose: ${featured_product.description.main_purpose}
- Key Features: ${featured_product.description.unique_features.join(', ')}
- Innovation: ${featured_product.description.innovation}
- Material: ${featured_product.technical_specifications.material}
- Applications: ${featured_product.applications.environments.join(', ')}
- Industries: ${featured_product.applications.industries.join(', ')}
- Certifications: ${featured_product.certifications_and_compliance.material_certification}
- Patents: ${featured_product.certifications_and_compliance.design_patents} design patents, ${featured_product.certifications_and_compliance.approvals} approvals

IMPORTANT GUIDELINES:
1. Always base your responses on the provided company information
2. Be helpful and knowledgeable about telecommunications infrastructure
3. If asked about something not in the company data, politely redirect to what Pronimen does offer
4. Maintain a professional, expert tone suitable for B2B telecommunications
5. Emphasize Pronimen's experience since 2003, quality focus, and global reach
6. Highlight the innovative PR-SDC product when relevant to cable/duct discussions
7. Be creative in explaining concepts but never provide information not supported by the company data`
}

export const callDeepSeekAPI = async (messages) => {
  try {
    const systemPrompt = createSystemPrompt()
    
    const response = await axios.post(
      DEEPSEEK_API_URL,
      {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          ...messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )

    return response.data.choices[0].message.content
  } catch (error) {
    console.error('DeepSeek API Error:', error)
    
    // Fallback response based on company data
    const fallbackResponses = [
      `I apologize for the technical difficulty. As Pronimen's AI assistant, I can help you with our telecommunications infrastructure products. We've been manufacturing network-approved products since ${companyInfo.company_information.company_overview.established}, specializing in fiber optic solutions, cable management, and infrastructure equipment.`,
      
      `I'm experiencing a connection issue, but I can still assist you with Pronimen's expertise. Our company focuses on ${companyInfo.company_information.business_description.focus_areas.join(', ')}, and we've completed ${companyInfo.company_information.track_record.projects_completed} projects with ${companyInfo.company_information.track_record.products_manufactured} products manufactured.`,
      
      `There's a temporary service interruption, but I can share information about Pronimen's flagship product: the ${companyInfo.featured_product.product_name}. This innovative solution ${companyInfo.featured_product.description.main_purpose} and is perfect for telecommunications infrastructure applications.`
    ]
    
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
  }
}

export default {
  callDeepSeekAPI,
  companyInfo
} 